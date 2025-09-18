export class JwtPayload {
  email: string;
  phone: string;
  name: string;
  id: string; // user.id, usually number or string depending on your DB
  role: string;
}
