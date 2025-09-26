import { Table, Column, DataType, HasMany } from 'sequelize-typescript';
import * as bcrypt from 'bcrypt';
import { BaseModel } from './base.model';
import { Todo } from './todo.model';
import { UserCore } from 'src/shared/monorepo/user';

@Table({ tableName: 'users' })
export class User extends BaseModel implements UserCore {
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  })
  declare email: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    set(value: string) {
      const hashedPassword = bcrypt.hashSync(value, 10);
      this.setDataValue('password', hashedPassword);
    },
  })
  declare password: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare username: string;

  @HasMany(() => Todo)
  declare todos: Todo[];

  async comparePassword(attempt: string): Promise<boolean> {
    return bcrypt.compare(attempt, this.password);
  }
}
