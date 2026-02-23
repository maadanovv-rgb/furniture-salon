import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-10 sm:pt-14">

        {/* БАННЕР */}
        <div className="relative w-full overflow-hidden rounded-[24px] border border-stone-200">
          <div className="relative h-[240px] sm:h-[420px] w-full">
            <Image
              src="/banner.webp"
              alt="Баннер мебели"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        {/* ТЕКСТ НИЖЕ БАННЕРА */}
        {/* Нижние карточки */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div className="rounded-2xl border border-stone-200 bg-white p-4">
            <div className="font-semibold">7–30 дней</div>
            <div className="text-stone-500">сроки</div>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4">
            <div className="font-semibold">Гарантия</div>
            <div className="text-stone-500">документально</div>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4">
            <div className="font-semibold">Материалы</div>
            <div className="text-stone-500">Egger / МДФ</div>
          </div>
          <div className="rounded-2xl border border-stone-200 bg-white p-4">
            <div className="font-semibold">Монтаж</div>
            <div className="text-stone-500">под ключ</div>
          </div>
        </div>

    </section>
  );
}
