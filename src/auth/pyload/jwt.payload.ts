export class JwtPayload {
  username: string;
  id: number; // user.id, usually number or string depending on your DB
  role: string;
}
