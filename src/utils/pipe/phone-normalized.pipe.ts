import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { normalizePhoneNumber } from '../normalize-phone.util';
// import { normalizePhoneNumber } from '../utils/phone.util';

@Injectable()
export class PhoneNormalizePipe implements PipeTransform {
  transform(value: any) {
    if (!value) return value;
    const normalized = normalizePhoneNumber(value);
    if (!normalized) {
      throw new BadRequestException(`Invalid phone number: ${value}`);
    }
    return normalized;
  }
}
