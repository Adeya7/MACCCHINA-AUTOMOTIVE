import type { VehicleCurrencyCode } from "@/app/dashboard/DashboardDataProvider";

const DEFAULT_LOCALE = "en-KE";

/** Format numeric vehicle prices for the selected market currency. */
export function formatCurrency(amount: number, currency: VehicleCurrencyCode, locale = DEFAULT_LOCALE): string {
  if (!Number.isFinite(amount)) {
    return "—";
  }

  const options: Intl.NumberFormatOptions = {
    style: "currency",
    currency,
    currencyDisplay: currency === "KES" ? "code" : "symbol",
  };
  if (currency === "KES") {
    options.minimumFractionDigits = 0;
    options.maximumFractionDigits = 0;
  }
  const formatter = new Intl.NumberFormat(locale, options);

  if (currency !== "KES") {
    return formatter.format(amount);
  }

  const amountParts = formatter.formatToParts(amount)
    .filter((part) => part.type !== "currency" && part.type !== "literal")
    .map((part) => part.value)
    .join("");

  return `KSh ${amountParts}`;
}
