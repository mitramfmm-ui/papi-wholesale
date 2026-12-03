/** Persian-digit number with thousands separators: 3240000 → «۳٬۲۴۰٬۰۰۰» */
export const faNumber = (n: number) => n.toLocaleString("fa-IR");

/** Discount of `price` against `base`, rounded: (3900000, 3240000) → «۱۷٪» */
export const faPercentOff = (base: number, price: number) =>
  `${Math.round((1 - price / base) * 100).toLocaleString("fa-IR")}٪`;

/** Persian/Arabic digits → Latin digits */
export const toLatinDigits = (s: string) =>
  s
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));

/** Normalise text for search: Arabic ي/ك → Persian ی/ک, digits to Latin, ZWNJ to space. */
export const normalizeSearch = (s: string) =>
  toLatinDigits(s.toLowerCase())
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/‌/g, " ")
    .trim();
