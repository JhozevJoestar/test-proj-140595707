import { it, expect } from "vitest";
import {
  getOrder,
  invoiceAvailable,
  stepState,
  scenarios,
} from "../src/data/scenarios";
import { line, money, totals } from "../src/utils/money";
import source from "../materials/order.json";
const main = getOrder(4);
it("сводка заявки", () =>
  expect(totals(main.items)).toEqual({
    count: 10,
    matched: 9,
    pending: 1,
    total: 13178600,
  }));
it("суммы строк в копейках", () =>
  expect(main.items.map(line)).toEqual(
    source.items.map((item) => item.lineTotalKopecks),
  ));
it("счёт и отгрузка соответствуют исходной заявке", () => {
  expect(main.number).toBe("853933");
  expect(main.invoice.number).toBe("DEMO-853933");
  expect(main.items.map((i) => i.offer?.shipment ?? null)).toEqual(
    source.items.map((i) => i.shippingEta),
  );
  expect(main.items[9].offer).toBeUndefined();
  expect(main.buyer.ИНН).toBe("0000000000");
});
it("нет цены до подбора", () => {
  expect(money(line(main.items[9]))).toBe("—");
  expect(totals(main.items.slice(0, 9)).total).toBe(totals(main.items).total);
});
it("этапы", () =>
  expect([0, 1, 2, 3, 4].map((i) => stepState(1, i))).toEqual([
    "done",
    "current",
    "future",
    "future",
    "future",
  ]));
it("счёт только после выставления", () => {
  const orders = scenarios.map((_, i) => getOrder(i));
  expect(orders.map(invoiceAvailable)).toEqual([
    false,
    false,
    false,
    false,
    true,
    true,
  ]);
  expect(orders.map((o) => totals(o.items).matched)).toEqual([
    0, 9, 9, 9, 9, 9,
  ]);
  expect(orders.map((o) => o.stage)).toEqual([0, 1, 2, 3, 4, 4]);
});
it("оплата не меняет этап и сумму счёта", () => {
  expect(getOrder(4).payment).toBe("waiting");
  expect({ ...getOrder(4), payment: "paid" }).toEqual(getOrder(5));
  expect(totals(getOrder(5).items).total).toBe(13178600);
});
