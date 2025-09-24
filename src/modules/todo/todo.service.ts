import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Todo } from '../../shared/database/models/todo.model';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

@Injectable()
export class TodoService {
  constructor(
    @InjectModel(Todo)
    private readonly todoModel: typeof Todo,
  ) {}

  async create(createTodoDto: CreateTodoDto, userId: string): Promise<Todo> {
    return this.todoModel.create({
      ...createTodoDto,
      userId, // Связываем задачу с пользователем
    });
  }

  async findAllForUser(userId: string): Promise<Todo[]> {
    return this.todoModel.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']],
    });
  }

  async findOne(id: string, userId: string): Promise<Todo> {
    const todo = await this.todoModel.findOne({
      where: { id, userId },
    });
    if (!todo) {
      throw new NotFoundException(`Todo with ID ${id} not found`);
    }
    return todo;
  }

  async update(
    id: string,
    updateTodoDto: UpdateTodoDto,
    userId: string,
  ): Promise<Todo> {
    const todo = await this.findOne(id, userId); // Проверяем принадлежность и существование
    await todo.update(updateTodoDto);
    return todo.reload(); // Перезагружаем, чтобы получить обновленные данные
  }

  async remove(id: string, userId: string): Promise<void> {
    const todo = await this.findOne(id, userId);
    await todo.destroy();
  }
}
