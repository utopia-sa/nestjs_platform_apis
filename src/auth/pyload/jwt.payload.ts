export class JwtPayload {
  username: string;
  sub: number; // user.id, usually number or string depending on your DB
  role: string;
}
