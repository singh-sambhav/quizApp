export interface ILeaderboardEntry {
  userId: string;
  username: string;
  score: number;
  rank: number;
  isCurrentUser: boolean;
}

export interface ILeaderboardView {
  topN: ILeaderboardEntry[];
  userWindow: ILeaderboardEntry[] | null;
  hasGapBetween: boolean;
  currentUserRank: number | null;
  totalEntries: number;
}
