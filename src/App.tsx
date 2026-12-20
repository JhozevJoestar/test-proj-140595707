import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { money, totals } from "./utils/money";
import { Header } from "./components/Header";
import { getOrder, stages } from "./data/scenarios";
import { Summary } from "./features/order/Summary";
import { Products } from "./features/order/Products";
import { Progress } from "./features/order/Progress";
export default function App() {
  const [index, set] = useState(4);
  const order = getOrder(index);
  const { matched, count, total } = totals(order.items);
  return (
    <>
      <Header buyer={order.buyer.Организация} index={index} change={set} />
      <main id="order" className="wrap pb-10">
        <div
          aria-live="polite"
          className="flex flex-wrap gap-3 items-center mt-7 mb-5"
        >
          <h1 className="font-bold tracking-tight text-[clamp(23px,3vw,30px)]">
            Заявка № {order.number}
          </h1>
          <span className="tag bg-blue-100 text-blue-800">
            <span className="size-2 bg-blue-600 rounded-full" />
            {stages[order.stage]}
          </span>
          {order.date && (
            <span className="date flex items-center gap-2 ml-auto text-slate-600">
              <CalendarDays size={16} />
              Создана{" "}
              {new Date(order.date + "T00:00:00").toLocaleDateString("ru-RU", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          )}
        </div>
        <a href="#summary" className="quick">
          Подобрано {matched} из {count} ·{" "}
          {order.items.some((item) => !item.offer) ? "Предварительно" : "Итого"}{" "}
          {matched ? money(total) : "—"} ↓
        </a>
        <Progress order={order} />
        <div className="layout grid gap-5 mt-5 items-start">
          <Products key={index} items={order.items} />
          <Summary order={order} />
        </div>
        <footer className="mt-6 muted">
          СнабПро · Кабинет покупателя / Заявка № {order.number} ·
          Демонстрационные данные
        </footer>
      </main>
    </>
  );
}
