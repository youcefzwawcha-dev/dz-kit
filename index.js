const MOBILE = /^(?:\+213|00213|0)([567]\d{8})$/;

const clean = (input) => String(input).replace(/[\s.\-()]/g, "");

/** True if input is an Algerian mobile number (05, 06 or 07). */
export function isMobile(input) {
  return MOBILE.test(clean(input));
}

/** Returns +213XXXXXXXXX, or null if the number is invalid. */
export function toInternational(input) {
  const match = clean(input).match(MOBILE);
  return match ? `+213${match[1]}` : null;
}

/** Returns 0XXXXXXXXX, or null if the number is invalid. */
export function toLocal(input) {
  const match = clean(input).match(MOBILE);
  return match ? `0${match[1]}` : null;
}

/** Formats a number as Algerian dinars. */
export function formatDZD(amount, locale = "fr-DZ") {
  if (!Number.isFinite(amount)) throw new TypeError("amount must be a finite number");
  return new Intl.NumberFormat(locale, { style: "currency", currency: "DZD" }).format(amount);
}

/** 1 dinar = 100 centimes (useful for prices quoted in centimes). */
export function centimesToDinars(centimes) {
  if (!Number.isFinite(centimes)) throw new TypeError("centimes must be a finite number");
  return centimes / 100;
}
