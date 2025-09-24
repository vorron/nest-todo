import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TodoService } from './todo.service';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { User } from '../../shared/types/user.decorator';
import { type JwtUser } from '../../shared/types/user.interface';

@UseGuards(JwtAuthGuard) // Защищаем все маршруты контроллера JWT
@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  create(@Body() createTodoDto: CreateTodoDto, @User() user: JwtUser) {
    return this.todoService.create(createTodoDto, user.userId);
  }

  @Get()
  findAll(@User('userId') userId: string) {
    return this.todoService.findAllForUser(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @User('userId') userId: string) {
    return this.todoService.findOne(id, userId);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateTodoDto: UpdateTodoDto,
    @User('userId') userId: string,
  ) {
    return this.todoService.update(id, updateTodoDto, userId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @User('userId') userId: string) {
    return this.todoService.remove(id, userId);
  }
}
