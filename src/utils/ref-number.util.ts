export function generateReference(prefix: string): string {
  const now = new Date();

  const year = String(now.getFullYear()).slice(-2);
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');

  const datePart = `${year}${month}${day}`;
  const codePart = generateShortTimeCode(now);

  return `${prefix}-${datePart}-${codePart}`;
}

function generateShortTimeCode(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  const ms = String(date.getMilliseconds()).padStart(3, '0');

  // Tiny entropy to reduce same-millisecond collision risk
  const entropy = Math.floor(Math.random() * 36); // 0 - 35

  // Example raw: 13452348227
  const raw = `${hh}${mm}${ss}${ms}${String(entropy).padStart(2, '0')}`;

  const encoded = Number(raw).toString(36).toUpperCase();

  return encoded.padStart(5, '0');
}
