export enum AuthErrorCode {
  AccountExists = 'ACCOUNT_EXISTS',
  InvalidOtp = 'INVALID_OTP',
  ResetRequestInvalid = 'RESET_REQUEST_INVALID',
  ResetRequestExpired = 'RESET_REQUEST_EXPIRED',
  HashingError = 'HASHING_ERROR',
  MissingContact = 'MISSING_CONTACT',
  UserNotExist = 'USER_NOT_EXIST',
  DeletedUser = 'DELETED_USER',
  SessionExpired = 'SESSION_EXPIRED',
  HashingAccrued = 'HASHING_ACCURED',
  InvalidCredentials = 'INVALID_CREDENTIALS',
  PasswordNotMatch = 'PASSWORD_NOT_MATCH',
}
