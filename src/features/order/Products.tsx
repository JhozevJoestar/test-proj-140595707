import { useState } from "react";
import { CornerDownRight, CircleCheck, Clock3 } from "lucide-react";
import type { Item } from "../../types";
import { money, line, totals } from "../../utils/money";
function Product({ item: i }: { item: Item }) {
  return (
    <tr>
      <td className="text-slate-500">{i.id}</td>
      <td>
        <strong>{i.name}</strong>
        <div className="flex gap-1.5 mt-1 text-slate-600 text-[13px]">
          <CornerDownRight
            size={15}
            className="shrink-0 mt-0.5 text-slate-400"
          />
          <span>
            <span className="sr-only">Предложение поставщика. </span>
            {i.offer?.product ?? "Цена появится после подбора"}
            {i.offer && (
              <small className="block text-xs mt-1">
                Артикул {i.offer.sku}
              </small>
            )}
          </span>
        </div>
      </td>
      <td data-label="Количество">
        {i.qty} {i.unit}
      </td>
      <td data-label="Цена за ед.">{money(i.offer?.price)}</td>
      <td data-label="Сумма">
        <strong>{money(line(i))}</strong>
      </td>
      <td data-label="Отгрузка">{i.offer?.shipment ?? "—"}</td>
      <td>
        {i.offer ? (
          <span className="tag success">
            <CircleCheck size={14} />
            Подобрано
          </span>
        ) : (
          <span className="tag pending">
            <Clock3 size={14} />
            Ожидает подбора
          </span>
        )}
      </td>
    </tr>
  );
}
export function Products({ items }: { items: Item[] }) {
  const [filter, set] = useState(0);
  const { count, matched, pending } = totals(items);
  const rows = items.filter(
    (i) => !filter || Boolean(i.offer) === (filter === 1),
  );
  return (
    <section className="panel overflow-hidden">
      <h2 className="px-6 pt-5">
        Товары в заявке{" "}
        <span className="text-slate-500 font-normal text-base ml-1">
          {count}
        </span>
      </h2>
      <div className="tabs flex px-6 gap-6">
        {["Все позиции", "Подобранные", "Ожидают подбора"].map((name, i) => (
          <button key={i} aria-pressed={i === filter} onClick={() => set(i)}>
            {name} <span>{[count, matched, pending][i]}</span>
          </button>
        ))}
      </div>
      <table aria-label="Товары в заявке">
        <thead>
          <tr>
            {[
              "№",
              "Заявка / предложение",
              "Кол-во",
              "Цена за ед.",
              "Сумма",
              "Отгрузка",
              "Статус",
            ].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((i) => (
            <Product key={i.id} item={i} />
          ))}
        </tbody>
      </table>
      {!rows.length && (
        <p role="status" className="p-6 text-center">
          Нет позиций по этому фильтру
        </p>
      )}
    </section>
  );
}
