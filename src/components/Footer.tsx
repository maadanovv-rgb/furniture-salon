import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="font-semibold">Мебельный салон</div>
            <div className="text-sm text-zinc-600">Кухни · Шкафы · Мягкая · На заказ</div>
          </div>
          <div className="flex gap-5 text-sm">
            <Link className="text-zinc-600 hover:text-zinc-950" href="/catalog">
              Каталог
            </Link>
            <Link className="text-zinc-600 hover:text-zinc-950" href="/portfolio">
              Портфолио
            </Link>
            <Link className="text-zinc-600 hover:text-zinc-950" href="/contacts">
              Контакты
            </Link>
          </div>
        </div>
        <div className="mt-8 text-xs text-zinc-500">© {new Date().getFullYear()} Все права защищены</div>
      </div>
    </footer>
  );
}
