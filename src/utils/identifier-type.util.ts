import { BadRequestException } from '@nestjs/common';
import { isEmail, isMobilePhone } from 'validator';
import { UserIdentifierTypeEnum } from '../user/user-identifier-type.enum';

export function getIdentifierType(identifier: string): UserIdentifierTypeEnum {
  if (isEmail(identifier)) return UserIdentifierTypeEnum.Email;
  if (isMobilePhone(identifier, 'any')) return UserIdentifierTypeEnum.Phone;
  throw new BadRequestException(
    'Identifier must be a valid email or phone number',
  );
}
