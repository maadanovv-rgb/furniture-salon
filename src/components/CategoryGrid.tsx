import Link from "next/link";
import { categories } from "@/lib/data";

export default function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {categories.map((c) => (
        <Link
          key={c.title}
          href={c.href}
          className="group rounded-[24px] border border-zinc-200 bg-white p-6 hover:bg-zinc-50 transition"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-lg font-semibold tracking-tight">{c.title}</div>
              <div className="mt-1 text-sm text-zinc-600">{c.desc}</div>
            </div>
            <div className="h-9 w-9 rounded-2xl border border-zinc-200 bg-white flex items-center justify-center group-hover:bg-zinc-100 transition">
              →
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
