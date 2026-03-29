export class JwtPayload {
  id: string;
  identifier: string;
  email: string | null;
  phone: string | null;
  name: string | undefined;
  role: string;
  platform: string;
  isProfileCompleted: boolean;
}
