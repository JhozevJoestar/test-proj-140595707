import { Building2, ChevronDown } from "lucide-react";
import type { Order } from "../../types";
import { totals, money } from "../../utils/money";
import { Invoice } from "../invoice/Invoice";
export function Summary({ order }: { order: Order }) {
  const { count, matched, pending, total } = totals(order.items);
  return (
    <aside id="summary" className="grid gap-4 content-start">
      <section className="panel p-5">
        <h2>Итого по заявке</h2>
        <dl className="grid gap-3 my-4">
          {Object.entries({
            "Всего позиций": count,
            Подобрано: matched,
            "Ожидают подбора": pending,
          }).map(([label, n]) => (
            <div key={label} className="flex justify-between">
              <dt className="text-slate-600">{label}</dt>
              <dd className="font-semibold">{n}</dd>
            </div>
          ))}
        </dl>
        <div className="border-t border-slate-200 pt-4">
          {pending > 0 ? "Предварительная стоимость" : "Итоговая стоимость"}
          <p className="text-[30px] font-bold tracking-tight">
            {matched ? money(total) : "—"}
          </p>
        </div>
        {pending > 0 && (
          <p className="muted mt-1">
            {!matched
              ? "Стоимость появится после подбора первого товара."
              : pending
                ? "Стоимость рассчитана по " +
                  matched +
                  " из " +
                  count +
                  " позиций. Итоговая сумма может измениться после завершения подбора"
                : "Цены проходят проверку и могут измениться."}
          </p>
        )}
      </section>
      <Invoice order={order} />
      <details className="panel p-5 group">
        <summary className="flex gap-2 items-center cursor-pointer font-semibold text-base">
          <Building2 size={19} className="text-blue-600" />
          Реквизиты покупателя
          <ChevronDown size={17} className="ml-auto group-open:rotate-180" />
        </summary>
        <dl>
          {Object.entries(order.buyer).map(([k, v]) => (
            <div className="mt-3" key={k}>
              <dt className="muted">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </details>
    </aside>
  );
}
