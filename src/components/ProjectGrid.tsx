import { projects } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";


export default function ProjectGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map((p) => (
        <Link key={p.slug} href={`/portfolio/${p.slug}`} className="rounded-[24px] border border-stone-200 bg-white p-6">
          <div className="text-xs text-zinc-500">{p.tag}</div>
          <div className="mt-2 text-lg font-semibold tracking-tight">{p.title}</div>
          <div className="mt-1 text-sm text-zinc-600">{p.meta}</div>
          <div className="mt-5 relative h-52 w-full overflow-hidden rounded-2xl">
            <Image
                src={p.img}
                alt={p.title}
                fill
                className="object-cover transition duration-500 hover:scale-105"
            />
            </div>
          <button className="mt-5 w-full rounded-2xl bg-amber-200 text-stone-900 hover:bg-amber-300 px-4 py-2.5 text-sm font-medium text-white transition">
            Рассчитать стоимость
          </button>
        </Link>
      ))}
    </div>
  );
}
