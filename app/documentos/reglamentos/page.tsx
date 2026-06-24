import PageHero from "@/components/PageHero";
import DocumentCard from "@/components/DocumentCard";
import SectionHeader from "@/components/SectionHeader";

export default function ReglamentosPage() {
  return (
    <>
      <PageHero
        title="Reglamentos"
        subtitle="Documentos normativos que rigen la vida institucional del Colegio Leonardo Da Vinci."
        breadcrumb="Documentos"
      />
      <section className="py-14 lg:py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Documentos Normativos"
            subtitle="Descarga los reglamentos y estatutos institucionales."
          />
          <div className="grid gap-4">
            <DocumentCard
              title="Manual de Convivencia 2026 — 2027"
              description="Documento que regula la convivencia escolar, deberes y derechos de la comunidad educativa."
              href="/documentos/reglamentos/MANUAL DE CONVIVENCIA 2026-2027.pdf"
            />
            <DocumentCard
              title="Reglamento Interno de Trabajo"
              description="Normas que regulan las relaciones laborales dentro de la institución."
              href="/documentos/reglamentos/2. REGLAMENTO INTERNO DE TRABAJO.pdf"
            />
            <DocumentCard
              title="Estatutos Asociación de Padres de Familia"
              description="Estatutos que regulan la Asociación de Padres de Familia del Colegio LDV."
              href="/documentos/reglamentos/3.ESTATUTOS DE ASOCIAIÓN DE PADRES D EFAMILIA COLEGIO LDV.pdf"
            />
          </div>
        </div>
      </section>
    </>
  );
}
