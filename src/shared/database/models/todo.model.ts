import {
  Table,
  Column,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { BaseModel } from './base.model';
import { User } from './user.model';
import { Priority, TodoCore } from 'src/shared/monorepo/todo';

@Table({ tableName: 'todos' })
export class Todo extends BaseModel implements TodoCore {
  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  declare title: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  declare description: string;

  @Column({
    type: DataType.BOOLEAN,
    defaultValue: false,
  })
  declare isCompleted: boolean;

  @Column({
    type: DataType.ENUM(...Object.values(Priority)),
    defaultValue: 'medium',
  })
  declare priority: Priority;

  @Column({
    type: DataType.DATE,
    allowNull: true,
  })
  declare dueDate: Date;

  @ForeignKey(() => User)
  @Column({
    type: DataType.UUID, // Теперь тип соответствует BaseModel.id
    allowNull: false,
  })
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;
}
