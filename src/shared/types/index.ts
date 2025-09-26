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
