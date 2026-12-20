import { Building2, ChevronDown, SlidersHorizontal } from "lucide-react";
import { scenarios } from "../data/scenarios";
export function Header({
  buyer,
  index,
  change,
}: {
  buyer: string;
  index: number;
  change: (n: number) => void;
}) {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="wrap flex items-center gap-5 py-4 flex-wrap">
        <div className="flex items-center gap-2 font-bold text-2xl tracking-tight">
          <svg width="36" height="38" viewBox="0 0 36 38" aria-hidden>
            <path
              fill="#2364ee"
              d="M18 1 35 10 18 19 1 10Z M1 14 16 22 16 37 1 29Z"
            />
            <path fill="#1745ba" d="M20 22 35 14 35 29 20 37Z" />
          </svg>
          СнабПро
        </div>
        <nav className="hidden lg:block border-l border-slate-200 pl-5 text-slate-600">
          Кабинет покупателя　/　<a href="#order">Моя заявка</a>
        </nav>
        <label className="demo relative flex items-center gap-2 ml-auto border border-slate-300 rounded-lg px-3 py-2 cursor-pointer focus-within:ring-2 hover:bg-slate-50">
          <SlidersHorizontal size={16} /> Деморежим <ChevronDown size={16} />
          <select
            aria-label="Деморежим"
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
            value={index}
            onChange={(e) => change(Number(e.target.value))}
          >
            {scenarios.map((s, i) => (
              <option key={s} value={i}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <div className="buyer flex items-center gap-2.5 font-semibold">
          <span className="bg-blue-50 text-blue-700 rounded-full p-2.5">
            <Building2 size={19} />
          </span>
          {buyer}
        </div>
      </div>
    </header>
  );
}
