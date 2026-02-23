import Section from "@/components/Section";
import ProjectGrid from "@/components/ProjectGrid";

export default function CatalogPage() {
  return (
    <Section
      title="Каталог"
      subtitle="Пока это демо-каталог. Дальше подключим реальные карточки, фильтры и фото."
    >
      <ProjectGrid />
    </Section>
  );
}
