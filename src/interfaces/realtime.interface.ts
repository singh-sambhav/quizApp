/**
 * Real-time event payloads pushed over WebSocket (Socket.IO).
 *
 * Events:
 *   user:state:updated    → sent to individual user after each answer
 *   leaderboard:updated   → broadcast to all connected clients after any score/streak change
 */

/** Emitted to the specific user after every answer submission */
export interface IUserStateUpdateEvent {
  userId: string;
  totalScore: number;
  currentStreak: number;
  maxStreak: number;
  currentDifficulty: number;
  leaderboardRankScore: number | null;
  leaderboardRankStreak: number | null;
  timestamp: string;
}

/** Emitted to ALL connected clients when the top leaderboard changes */
export interface ILeaderboardUpdateEvent {
  type: 'score' | 'streak';
  topN: Array<{
    userId: string;
    username: string;
    score: number;
    rank: number;
  }>;
  totalEntries: number;
  timestamp: string;
}

/** Socket.IO server-to-client event map */
export interface ServerToClientEvents {
  'user:state:updated': (payload: IUserStateUpdateEvent) => void;
  'leaderboard:updated': (payload: ILeaderboardUpdateEvent) => void;
}

/** Socket.IO client-to-server event map */
export interface ClientToServerEvents {
  'subscribe:user': (userId: string) => void;
  'unsubscribe:user': (userId: string) => void;
}
