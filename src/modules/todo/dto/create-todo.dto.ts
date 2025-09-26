import { Type } from 'class-transformer';
import { IsString, IsOptional, IsBoolean, IsEnum } from 'class-validator';
import { Priority } from 'src/shared/monorepo/todo';
import { TodoCore } from 'src/shared/monorepo/todo';

export class CreateTodoDto implements Partial<TodoCore> {
  @IsString()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsBoolean()
  @IsOptional()
  isCompleted?: boolean;

  @IsEnum(Priority)
  @IsOptional()
  priority?: Priority;

  @IsOptional()
  @Type(() => Date)
  dueDate?: Date;
}
