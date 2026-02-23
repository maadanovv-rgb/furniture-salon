import Link from "next/link";

export default function CTA() {
  return (
    <div className="rounded-[28px] border border-stone-200 bg-white from-stone-200 to-stone-100 p-7 sm:p-10 text-white">
      <div className="flex flex-col  md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-xl">
          <div className="text-xl sm:text-2xl font-semibold text-zinc-950">
            Получите расчёт за 15 минут
          </div>
          <div className="mt-2 text-sm text-zinc-950">
            Оставьте заявку — уточним размеры, материалы и предложим 2–3 решения под ваш бюджет.
          </div>
        </div>
        <Link
          href="/contacts"
          className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-zinc-950 bg-amber-200 text-stone-900 hover:bg-amber-300 transition text-center"
        >
          Оставить заявку
        </Link>
      </div>
    </div>
  );
}
