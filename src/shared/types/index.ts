import { User } from '../database/models';

export interface UserWithoutPassword {
  id: string;
  email: string;
  username: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface JwtPayload {
  email: string;
  sub: string;
  username: string;
  iat?: number;
  exp?: number;
}

export interface TodoCore {
  title: string;
  description: string;
  isCompleted: boolean;
  priority: Priority;
  dueDate: Date;
  userId: string;
  user: User;
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
}
