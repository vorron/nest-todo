import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { User } from '../../shared/database/models/user.model';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User)
    private userModel: typeof User,
  ) {}

  async findOneByEmail(email: string): Promise<User | null> {
    return this.userModel.findOne({ where: { email } });
  }

  async findOneById(id: string): Promise<User | null> {
    return this.userModel.findByPk(id);
  }

  async create(userData: {
    email: string;
    password: string;
    username: string;
  }): Promise<User> {
    return this.userModel.create(userData);
  }
}
