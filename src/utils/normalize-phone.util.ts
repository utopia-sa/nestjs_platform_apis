import { parsePhoneNumberFromString, CountryCode } from 'libphonenumber-js';

export function normalizePhoneNumber(
  value: unknown,
  defaultCountry?: string,
): string | null {
  if (!value) return null;
  if (typeof value !== 'string' && typeof value !== 'number') return null;
  const raw = String(value).trim();

  try {
    let phone = parsePhoneNumberFromString(raw);
    if (!phone && defaultCountry) {
      phone = parsePhoneNumberFromString(raw, defaultCountry as CountryCode);
    }
    return phone?.isValid() ? phone.number : null; // always E.164
  } catch {
    return null;
  }
}
