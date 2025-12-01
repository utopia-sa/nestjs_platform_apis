import { Transform } from 'class-transformer';
import { normalizePhoneNumber } from '../normalize-phone.util';
import { HttpException, HttpStatus } from '@nestjs/common';
// import { normalizePhoneNumber } from '../utils/phone.util';

export function Phone(defaultCountry?: string) {
  return Transform(({ value }) => {
    const normalized = normalizePhoneNumber(value, defaultCountry);
    // console.log(normalized);
    if (!normalized) {
      throw new HttpException(
        `Invalid phone number: ${value}`,
        HttpStatus.BAD_REQUEST,
      );
    }
    return normalized;
  });
}
