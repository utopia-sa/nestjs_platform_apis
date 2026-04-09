import { ProfileStatusEnum } from 'src/profile/b2b/profile-status.enum';
import { RoleEnum } from 'src/user/role.enum';

export class JwtPayload {
  id: string;
  identifier: string;
  email: string | null;
  phone: string | null;
  name: string | undefined;
  role: RoleEnum;
  platform: string;
  b2bProfileStatus: ProfileStatusEnum | null;
}
