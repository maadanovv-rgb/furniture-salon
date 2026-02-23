import Hero from "@/components/Hero";
import Section from "@/components/Section";
import CategoryGrid from "@/components/CategoryGrid";
import ProjectGrid from "@/components/ProjectGrid";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section
        title="Категории"
        subtitle="Выберите направление — покажем примеры, материалы и ориентир по бюджету."
      >
        <CategoryGrid />
      </Section>

      <Section
        title="Наши работы"
        subtitle="Живые проекты: сроки, материалы, стиль. Сделаем так же — или лучше."
      >
        <ProjectGrid />
      </Section>

      <section className="py-10 sm:py-14">
        <CTA />
      </section>
    </>
  );
}
