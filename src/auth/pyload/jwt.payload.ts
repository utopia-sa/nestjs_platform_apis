// src/auth/dto/jwt-payload.dto.ts
export class JwtPayload {
  username: string;
  sub: number; // user.id, usually number or string depending on your DB
  role: string;
}
