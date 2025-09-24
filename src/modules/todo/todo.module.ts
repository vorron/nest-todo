import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { TodoService } from './todo.service';
import { TodoController } from './todo.controller';
import { Todo } from '../../shared/database/models/todo.model';

@Module({
  imports: [SequelizeModule.forFeature([Todo])],
  controllers: [TodoController],
  providers: [TodoService],
  exports: [TodoService], // Если планируется использовать в других модулях
})
export class TodoModule {}
