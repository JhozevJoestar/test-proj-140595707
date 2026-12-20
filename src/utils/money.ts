import type { Item } from "../types";
export const line = (i: Item) => (i.offer ? i.offer.price * i.qty : null);
export function totals(items: Item[]) {
  const count = items.length,
    matched = items.filter((i) => i.offer).length;
  return {
    count,
    matched,
    pending: count - matched,
    total: items.reduce((sum, i) => sum + (line(i) ?? 0), 0),
  };
}
export function money(value?: number | null) {
  return value == null
    ? "—"
    : new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "RUB",
        minimumFractionDigits: value % 100 ? 2 : 0,
      }).format(value / 100);
}
