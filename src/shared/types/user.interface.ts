// interfaces/user.interface.ts
export interface JwtUser {
  userId: string;
  username?: string;
  email?: string;
}

export function isJwtUser(obj: unknown): obj is JwtUser {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'userId' in obj &&
    typeof (obj as JwtUser).userId === 'string'
  );
}
