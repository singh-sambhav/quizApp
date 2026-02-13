export interface IUser {
  id: string;
  username: string;
  createdAt: Date;
}

export interface IUserCreate {
  username: string;
}
