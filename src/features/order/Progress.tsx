import {
  Check,
  Search,
  ClipboardList,
  FileCheck2,
  ReceiptText,
  Info,
} from "lucide-react";
import type { Order } from "../../types";
import { message, stages, stepState } from "../../data/scenarios";
const icons = [ClipboardList, Search, ClipboardList, FileCheck2, ReceiptText];
export function Progress({ order }: { order: Order }) {
  return (
    <section className="panel progress" aria-label="Этапы обработки">
      <ol>
        {stages.map((label, i) => {
          const state = stepState(order.stage, i),
            Icon = state === "done" ? Check : icons[i];
          return (
            <li
              key={label}
              className={state}
              aria-current={state === "current" ? "step" : undefined}
            >
              <span>
                <Icon size={21} />
              </span>
              <div>
                <span className="sr-only">
                  {state === "done"
                    ? "Завершено"
                    : state === "future"
                      ? "Впереди"
                      : "Сейчас"}
                  .{" "}
                </span>
                {label}
              </div>
            </li>
          );
        })}
      </ol>
      <p className="flex items-start gap-3 bg-blue-50 rounded-lg py-3 px-4 text-[#254778]">
        <Info size={19} className="text-blue-600 shrink-0 mt-px" />
        {message(order)}
      </p>
    </section>
  );
}
