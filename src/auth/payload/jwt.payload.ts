import { ProfileStatusEnum } from 'src/profile/b2b/profile-status.enum';

export class JwtPayload {
  id: string;
  identifier: string;
  email: string | null;
  phone: string | null;
  name: string | undefined;
  role: string;
  platform: string;
  b2bProfileStatus: ProfileStatusEnum | null;
}
