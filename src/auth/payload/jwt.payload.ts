export class JwtPayload {
  username: string;
  id: string; // user.id, usually number or string depending on your DB
  role: string;
}
