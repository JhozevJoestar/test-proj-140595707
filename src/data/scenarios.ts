import data from "../../materials/order.json";
import type { Order, Stage } from "../types";
export const stages = [
  "Заявка получена",
  "Подбираем товары",
  "Готовим предложение",
  "Предложение готово",
  "Счёт выставлен",
] as const;
export const scenarios = [
  "Заявка получена",
  "Подбор товаров",
  "Подготовка предложения",
  "Предложение готово",
  "Ожидается оплата",
  "Оплачено",
];
export function getOrder(index: number): Order {
  if (!Number.isInteger(index) || !scenarios[index])
    throw Error("Неизвестный сценарий");
  const items = data.items.map((row) => ({
    id: row.id,
    name: row.clientName,
    qty: row.quantity,
    unit: row.unit,
    offer:
      index !== 0 &&
      row.status === "matched" &&
      row.supplierName &&
      row.supplierSku &&
      row.unitPriceKopecks != null
        ? {
            product: row.supplierName,
            sku: row.supplierSku,
            price: row.unitPriceKopecks,
            shipment: row.shippingEta ?? undefined,
          }
        : undefined,
  }));
  const { payer, number, invoice } = data;
  const base = {
    number,
    invoice: { number: invoice.number, filename: invoice.filename },
    buyer: {
      Организация: payer.name,
      ИНН: payer.inn,
      КПП: payer.kpp,
      "Юридический адрес": payer.address,
      "Электронная почта": payer.email,
      Примечание: payer.note,
    },
    items,
  };
  if (index >= 4)
    return { ...base, stage: 4, payment: index === 4 ? "waiting" : "paid" };
  return { ...base, stage: ([0, 1, 2, 3] as const)[index], payment: "none" };
}
export const stepState = (current: Stage, index: number) =>
  index < current ? "done" : index === current ? "current" : "future";
export const invoiceAvailable = (order: Order) => order.stage === 4;
export function message(order: Order) {
  return [
    "Мы получили вашу заявку. Проверьте перечень товаров и дождитесь начала подбора.",
    "Мы подбираем товары у поставщиков. Когда предложение будет готово, вы сможете проверить цены и состав заявки.",
    "Проверяем цены и сроки по девяти позициям. Для тройника DN160/110 45° ещё ищем поставщика. Пока от вас ничего не требуется.",
    "Сверьте девять предложенных товаров и сроки отгрузки. Тройник DN160/110 45° пока не входит в предложение.",
    order.payment === "paid"
      ? "В деморежиме оплачены девять позиций. Ожидайте отгрузки. Подбор тройника DN160/110 45° продолжается."
      : "Сверьте счёт на 9 позиций. Тройник DN160/110 45° пока подбираем, в счёт он не включён. Оплачивать учебный счёт не нужно.",
  ][order.stage];
}
