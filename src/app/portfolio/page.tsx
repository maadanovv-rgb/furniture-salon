import Section from "@/components/Section";
import ProjectGrid from "@/components/ProjectGrid";

export default function PortfolioPage() {
  return (
    <Section
      title="Портфолио"
      subtitle="Примеры наших работ. Можно сделать детальные страницы проектов."
    >
      <ProjectGrid />
    </Section>
  );
}
