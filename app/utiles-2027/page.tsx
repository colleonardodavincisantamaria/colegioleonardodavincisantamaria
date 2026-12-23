import type { Metadata } from "next";
import { CreditCard, ExternalLink, FileText, Mail, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/PageHero";
import DocumentCard from "@/components/DocumentCard";
import { CIRCULAR_UTILES_2027_URL, PAGOS_SANTILLANA_URL } from "@/lib/links";

export const metadata: Metadata = {
  title: "Listas de útiles y textos 2027 | Colegio Leonardo Da Vinci",
  description:
    "Circular, listas de útiles y textos escolares 2027 por grado e instructivo de pago en Santillana Compartir.",
};

const DOCS = "/documentos/2027";

const grados = [
  { grado: "Pre-jardín y Jardín", utiles: "utiles-prejardin-y-jardin", textos: "textos-preescolar" },
  { grado: "Transición", utiles: "utiles-transicion", textos: "textos-preescolar" },
  { grado: "Primero", utiles: "utiles-grado-1", textos: "textos-grado-1" },
  { grado: "Segundo", utiles: "utiles-grados-2-y-3", textos: "textos-grado-2" },
  { grado: "Tercero", utiles: "utiles-grados-2-y-3", textos: "textos-grado-3" },
  { grado: "Cuarto", utiles: "utiles-grados-4-y-5", textos: "textos-grado-4" },
  { grado: "Quinto", utiles: "utiles-grados-4-y-5", textos: "textos-grado-5" },
  { grado: "Sexto", utiles: "utiles-grados-6-a-11", textos: "textos-grado-6" },
  { grado: "Séptimo", utiles: "utiles-grados-6-a-11", textos: "textos-grado-7" },
  { grado: "Octavo", utiles: "utiles-grados-6-a-11", textos: "textos-grado-8" },
  { grado: "Noveno", utiles: "utiles-grados-6-a-11", textos: "textos-grado-9" },
  { grado: "Décimo", utiles: "utiles-grados-6-a-11", textos: "textos-grado-10" },
  { grado: "Once", utiles: "utiles-grados-6-a-11", textos: "textos-grado-11" },
];

function Heading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl lg:text-3xl font-bold text-navy">{title}</h2>
      {subtitle && <p className="mt-2 text-slate-500">{subtitle}</p>}
      <div className="mt-3 h-1 w-14 bg-orange rounded-full" />
    </div>
  );
}

export default function Utiles2027Page() {
  return (
    <>
      <PageHero
        title="Listas de útiles y textos 2027"
        subtitle="Circular para padres, listas por grado e instructivo de pago de los textos escolares."
        breadcrumb="Académico"
      />
      <section className="py-14 lg:py-20 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="rounded-2xl border border-orange/30 bg-orange/10 p-5 mb-5">
              <p className="text-navy font-semibold">
                3 % de descuento por pago anticipado del Kit Educativo Compartir 2027 para pagos
                realizados hasta el 31 de diciembre de 2026.
              </p>
            </div>
            <DocumentCard
              title="Circular informativa: listas de útiles y textos escolares 2027"
              description="Rectoría y Administración, 22 de diciembre de 2026."
              href={CIRCULAR_UTILES_2027_URL}
            />
          </div>

          <div id="textos" className="scroll-mt-24">
            <Heading
              title="Listas por grado"
              subtitle="Descarga la lista de útiles y la lista de textos del grado de tu hijo/a."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {grados.map(({ grado, utiles, textos }) => (
                <div key={grado} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
                  <h3 className="font-bold text-navy">{grado}</h3>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {[
                      { label: "Útiles", file: utiles },
                      { label: "Textos", file: textos },
                    ].map(({ label, file }) => (
                      <a
                        key={label}
                        href={`${DOCS}/${file}.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Lista de ${label.toLowerCase()} de ${grado} (PDF)`}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-blue/10 text-sm font-semibold text-navy hover:bg-blue/20 transition-colors"
                      >
                        <FileText size={15} className="text-blue" aria-hidden="true" />
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <Heading title="Textos de inglés, grados 6° a 11°" />
            <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm mb-4 text-sm text-slate-600 leading-relaxed space-y-2">
              <p>Los textos de inglés se adquieren de acuerdo con el nivel correspondiente:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>Niveles A1 a B2:</strong> Fly High Secondary, Richmond Solution.
                </li>
                <li>
                  <strong>Nivel C1:</strong> Fly Higher Secondary 2.0, Richmond Solution.
                </li>
              </ul>
              <p>Ambos textos se adquieren a través de la página web de Santillana.</p>
              <p>
                La tabla de niveles por estudiante no se publica en la web para proteger sus datos.
                Consulta el nivel de tu hijo/a directamente con el colegio.
              </p>
            </div>
            <DocumentCard
              title="Textos de inglés, grados 6° a 11°"
              href={`${DOCS}/textos-ingles-grados-6-a-11.pdf`}
            />
          </div>

          <div>
            <Heading
              title="Pago de los textos en línea"
              subtitle="Sigue el instructivo y realiza el pago en el portal de Santillana Compartir."
            />
            <DocumentCard
              title="Instructivo paso a paso para el pago"
              description="Registro, selección del estudiante y método de pago."
              href={`${DOCS}/paso-a-paso-pago-compartir.pdf`}
            />
            <a
              href={PAGOS_SANTILLANA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 bg-orange hover:bg-orange-light text-white font-semibold rounded-xl transition-colors shadow-lg shadow-orange/30"
            >
              <CreditCard size={16} aria-hidden="true" />
              Ir al portal de pagos
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <p className="mt-3 text-sm text-slate-500">
              Entrega de los kits en la institución entre 5 y 8 días hábiles tras la validación del
              pago.
            </p>
          </div>

          <div>
            <Heading
              title="Soporte de Santillana Compartir"
              subtitle="Para dudas durante el registro o el pago."
            />
            <ul className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-orange mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>
                  Fijo:{" "}
                  <a href="tel:+576013906950" className="text-blue font-medium">
                    (601) 390 6950
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle size={16} className="text-orange mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span>
                  Celular / WhatsApp:{" "}
                  <a
                    href="https://wa.me/573009121432"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue font-medium"
                  >
                    300 912 14 32
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-orange mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="break-all">
                  Servicio al cliente:{" "}
                  <a href="mailto:sac@santillana.com" className="text-blue font-medium">
                    sac@santillana.com
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-orange mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="break-all">
                  Notificaciones de pago:{" "}
                  <a href="mailto:pagos-co@santillana.com" className="text-blue font-medium">
                    pagos-co@santillana.com
                  </a>{" "}
                  (agrégalo a tus contactos para que los mensajes no lleguen a correo no deseado).
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
