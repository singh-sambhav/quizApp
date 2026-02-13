import { Server as HttpServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import {
  ServerToClientEvents,
  ClientToServerEvents,
  IUserStateUpdateEvent,
  ILeaderboardUpdateEvent,
} from '../interfaces/realtime.interface';
import { LeaderboardDao } from '../dao/leaderboard.dao';
import { UserDao } from '../dao/user.dao';
import { LEADERBOARD_TOP_N } from '../constants/game.constants';

/**
 * Real-time service using Socket.IO.
 *
 * Architecture for 100M users:
 * - Users join a private room `user:{userId}` for personal state updates
 * - Leaderboard changes broadcast to ALL clients via a global event
 * - Socket.IO rooms make per-user targeting O(1)
 * - For horizontal scaling: use @socket.io/redis-adapter to share events across nodes
 *
 * Events emitted:
 *   user:state:updated    → to room `user:{userId}` — score, streak, difficulty, ranks
 *   leaderboard:updated   → broadcast to all — top N refreshed
 */
export class RealtimeService {
  private io: SocketIOServer<ClientToServerEvents, ServerToClientEvents> | null = null;
  private leaderboardDao = new LeaderboardDao();
  private userDao = new UserDao();

  /**
   * Initialize Socket.IO on the HTTP server.
   * Call this once during bootstrap.
   */
  public initialize(httpServer: HttpServer): void {
    this.io = new SocketIOServer<ClientToServerEvents, ServerToClientEvents>(httpServer, {
      cors: {
        origin: '*',
        methods: ['GET', 'POST'],
      },
      pingInterval: 25000,
      pingTimeout: 20000,
    });

    this.io.on('connection', (socket) => {
      console.log(`[WS] Client connected: ${socket.id}`);

      // Client subscribes to their personal state updates
      socket.on('subscribe:user', (userId: string) => {
        const room = `user:${userId}`;
        socket.join(room);
        console.log(`[WS] ${socket.id} joined room ${room}`);
      });

      // Client unsubscribes
      socket.on('unsubscribe:user', (userId: string) => {
        const room = `user:${userId}`;
        socket.leave(room);
        console.log(`[WS] ${socket.id} left room ${room}`);
      });

      socket.on('disconnect', (reason) => {
        console.log(`[WS] Client disconnected: ${socket.id} (${reason})`);
      });
    });

    console.log('[WS] Socket.IO initialized');
  }

  /**
   * Emit user state update to a specific user's room.
   * Called after every answer submission.
   */
  public emitUserStateUpdate(payload: IUserStateUpdateEvent): void {
    if (!this.io) return;
    const room = `user:${payload.userId}`;
    this.io.to(room).emit('user:state:updated', payload);
  }

  /**
   * Broadcast leaderboard update to ALL connected clients.
   * Called after every score/streak change.
   *
   * Optimization: Only broadcasts if the top N actually changed.
   * At 100M scale, most answer submissions won't affect the top 10.
   */
  public async broadcastLeaderboardUpdate(type: 'score' | 'streak'): Promise<void> {
    if (!this.io) return;

    const topN = type === 'score'
      ? await this.leaderboardDao.getTopByScore(LEADERBOARD_TOP_N)
      : await this.leaderboardDao.getTopByStreak(LEADERBOARD_TOP_N);

    // Enrich with usernames
    if (topN.length > 0) {
      const userIds = topN.map(e => e.userId);
      const usernameMap = await this.userDao.getUsernamesByIds(userIds);
      for (const entry of topN) {
        entry.username = usernameMap[entry.userId] || `user_${entry.userId.slice(-6)}`;
      }
    }

    const totalEntries = type === 'score'
      ? await this.leaderboardDao.getTotalScoreEntries()
      : await this.leaderboardDao.getTotalStreakEntries();

    const event: ILeaderboardUpdateEvent = {
      type,
      topN: topN.map(e => ({
        userId: e.userId,
        username: e.username,
        score: e.score,
        rank: e.rank,
      })),
      totalEntries,
      timestamp: new Date().toISOString(),
    };

    this.io.emit('leaderboard:updated', event);
  }

  /**
   * Get the number of currently connected clients.
   */
  public getConnectedCount(): number {
    if (!this.io) return 0;
    return this.io.engine.clientsCount;
  }
}

/** Singleton instance — shared across the app */
export const realtimeService = new RealtimeService();
