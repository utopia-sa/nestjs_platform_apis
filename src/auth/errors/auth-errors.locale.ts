import { ErrorLocaleDto } from '../../common/dto/error-locale.dto';
import { AuthErrorCode } from './auth-errors.enum';

export const AuthErrorLocale: Record<AuthErrorCode, ErrorLocaleDto> = {
  [AuthErrorCode.AccountExists]: {
    error: 'Account already exists with the provided credentials',
    error_ar: 'هذا الحساب موجود بالفعل',
  },
  [AuthErrorCode.InvalidCredentials]: {
    error: 'INVALID CREDENTIAL',
    error_ar: 'بيانات تسجيل الدخول غير صالحة',
  },
  [AuthErrorCode.InvalidOtp]: {
    error: 'INVALID OTP',
    error_ar: 'الرمز غير صالح',
  },
  [AuthErrorCode.ResetRequestInvalid]: {
    error: 'Reset Request Invalid',
    error_ar: 'طلب غير صالح',
  },
  [AuthErrorCode.ResetRequestExpired]: {
    error: 'Reset password request has expired',
    error_ar: 'طلب تغير كلمه المرور منتهي الصلاحيه',
  },
  [AuthErrorCode.HashingError]: {
    error: 'Hashing has an error',
    error_ar: 'التشفير غير صالح',
  },
  [AuthErrorCode.MissingContact]: {
    error: 'Either phone or email must be provided.',
    error_ar: 'لابد من توافر رقم الهاتف و البريد الإلكتروني',
  },
  [AuthErrorCode.UserNotExist]: {
    error: 'User  Not Exist',
    error_ar: 'الحساب غير موجود',
  },
  [AuthErrorCode.DeletedUser]: {
    error:
      'supposed that user is already exist so plz login or contact the support',
    error_ar:
      'من المفترض أن المستخدم موجود بالفعل. يرجى تسجيل الدخول أو التواصل مع الدعم.',
  },
  [AuthErrorCode.SessionExpired]: {
    error: 'Session Expired',
    error_ar: 'انتهت صلاحية الجلسة',
  },
  [AuthErrorCode.HashingAccrued]: {
    error: 'Hashing Error Accrued',
    error_ar: 'خطأ في عملية التشفير',
  },
  [AuthErrorCode.PasswordNotMatch]: {
    error: 'Password does not match',
    error_ar: 'كلمة المرور غير صحيحة',
  },
  // [AuthErrorCode.InvalidRequest]: {
  //   error: 'Invalid request',
  //   error_ar: 'طلب غير صالح',
  // },
  // [AuthErrorCode.UserNotFound]: {
  //   error: 'User not found',
  //   error_ar: 'لم يتم العثور على المستخدم',
  // },
};
