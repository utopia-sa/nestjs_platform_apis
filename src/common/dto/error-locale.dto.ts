export class ErrorLocaleDto {
  error: string;
  error_ar: string;

  constructor(error: string, error_ar: string) {
    this.error = error;
    this.error_ar = error_ar;
  }
}
