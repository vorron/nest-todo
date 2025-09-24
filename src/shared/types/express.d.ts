// types/express.d.ts
import { JwtUser } from './user.interface';

declare global {
  namespace Express {
    interface Request {
      user: JwtUser;
    }
  }
}
