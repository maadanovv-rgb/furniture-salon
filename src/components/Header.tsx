import Link from "next/link";

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="text-sm font-medium text-zinc-700 hover:text-zinc-950 transition"
  >
    {children}
  </Link>
);

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/60 bg-white/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-zinc-950 text-white text-sm">
              M
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">Мебельный салон</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <NavLink href="/catalog">Каталог</NavLink>
            <NavLink href="/portfolio">Портфолио</NavLink>
            <NavLink href="/contacts">Контакты</NavLink>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contacts"
              className="rounded-2xl bg-amber-200 text-stone-900 hover:bg-amber-300 px-4 py-2 text-sm font-medium text-white transition"
            >
              Рассчитать стоимость
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
