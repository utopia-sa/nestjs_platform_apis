import { HttpException, HttpStatus } from '@nestjs/common';

export function checkUpdateBody<T>(body: Partial<T>) {
  if (
    !body ||
    Object.keys(body).length === 0 ||
    Object.values(body).every((val) => val === undefined)
  ) {
    throw new HttpException(
      'At least one parameter must be provided to update.',
      HttpStatus.BAD_REQUEST,
    );
  }
}
