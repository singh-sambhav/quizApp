import { IUser, IUserCreate } from '../interfaces/user.interface';

export class User implements IUser {
  public id: string;
  public username: string;
  public createdAt: Date;

  constructor(data: IUser) {
    this.id = data.id;
    this.username = data.username;
    this.createdAt = data.createdAt;
  }

  /**
   * Factory: create a new user from a create payload
   */
  public static fromCreate(data: IUserCreate, id: string): User {
    return new User({
      id,
      username: data.username,
      createdAt: new Date(),
    });
  }
}
