import { projects } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  return (
    <div className="py-14">
      <div className="grid lg:grid-cols-2 gap-10">
        <div className="relative h-[500px] w-full rounded-3xl overflow-hidden">
          <Image
            src={project.img}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        <div>
          <div className="text-sm text-stone-500">{project.tag}</div>
          <h1 className="mt-3 text-3xl font-semibold">{project.title}</h1>
          <p className="mt-3 text-stone-600">{project.meta}</p>
          <p className="mt-6 text-stone-700 leading-relaxed">{project.description}</p>
          <button className="mt-6 rounded-2xl bg-amber-200 text-stone-900 hover:bg-amber-300 px-6 py-3 text-sm font-medium transition">
            Рассчитать стоимость
          </button>
        </div>
      </div>
    </div>
  );
}
