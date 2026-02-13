import { IUser, IUserCreate } from '../interfaces/user.interface';
import { UserModel } from './schemas/user.schema';

export class UserDao {

  public async findById(id: string): Promise<IUser | null> {
    const doc = await UserModel.findById(id).lean();
    if (!doc) return null;

    return {
      id: doc._id.toString(),
      username: doc.username,
      createdAt: doc.createdAt as Date,
    };
  }

  public async findByUsername(username: string): Promise<IUser | null> {
    const doc = await UserModel.findOne({ username }).lean();
    if (!doc) return null;

    return {
      id: doc._id.toString(),
      username: doc.username,
      createdAt: doc.createdAt as Date,
    };
  }

  public async create(data: IUserCreate): Promise<IUser> {
    const doc = await UserModel.create(data);
    return {
      id: doc._id.toString(),
      username: doc.username,
      createdAt: doc.createdAt as Date,
    };
  }

  public async findOrCreate(username: string): Promise<IUser> {
    const existing = await this.findByUsername(username);
    if (existing) return existing;
    return this.create({ username });
  }

  public async getUsernamesByIds(userIds: string[]): Promise<Record<string, string>> {
    const docs = await UserModel.find({ _id: { $in: userIds } }).lean();
    const map: Record<string, string> = {};
    for (const doc of docs) {
      map[doc._id.toString()] = doc.username;
    }
    return map;
  }
}
