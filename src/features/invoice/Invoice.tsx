import { money, totals } from "../../utils/money";
import { FileText, Download } from "lucide-react";
import type { Order } from "../../types";
import { invoiceAvailable } from "../../data/scenarios";
export function Invoice({ order }: { order: Order }) {
  const { matched, total } = totals(order.items);
  return (
    <section className="panel p-5">
      <h2 className="flex gap-2 items-center">
        <FileText size={20} className="text-blue-600" />
        Счёт на оплату
      </h2>
      {invoiceAvailable(order) ? (
        <>
          <p className="mt-3 font-semibold">
            № {order.invoice.number} · {money(total)}
          </p>
          <p className="muted">
            В счёте только подобранные позиции ({matched})
          </p>
          <p className="my-3">
            {order.payment === "paid" ? "Оплачено" : "Ожидается оплата"}
          </p>
          <a
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white py-3 font-semibold"
            href="/documents/invoice.pdf"
            download={order.invoice.filename}
          >
            <Download size={17} />
            Скачать счёт PDF
          </a>
          <p className="text-amber-900 text-sm mt-3">
            Учебный счёт. Не предназначен для оплаты
          </p>
          {order.payment === "paid" && (
            <p className="muted mt-2">
              Оплата смоделирована. В PDF сохранён статус на момент выставления
              счёта.
            </p>
          )}
        </>
      ) : (
        <>
          <p className="font-medium mt-3">Счёт ещё не выставлен</p>
          <p className="muted mt-1">
            Скачать PDF можно будет после оформления предложения и выставления
            счёта.
          </p>
        </>
      )}
    </section>
  );
}
