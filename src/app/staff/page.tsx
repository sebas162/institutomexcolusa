import type { Metadata } from "next";
import StaffClient from "./StaffClient";
import DirectoraImage from "@/assets/img-ponentes/Directora.png";

const SITE_URL = "https://www.institutomexcolusa.com";

const directorGeneralJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jenny Aragón",
  jobTitle: "Directora General",
  worksFor: {
    "@type": "Organization",
    name: "Instituto Mex-Col-USA",
    url: `${SITE_URL}/`,
  },
  image: `${SITE_URL}${DirectoraImage.src}`,
  description:
    "Directora General del Instituto Mex-Col-USA, con más de 20 años de experiencia en el sector de la medicina estética. Licenciada en Administración de Empresas, especializada en Administración de la Salud, y Esteticista Facial y Corporal, con sólida experiencia en la gestión de clínicas de medicina estética y en la educación en medicina estética.",
};

export const metadata: Metadata = {
  title: "Directores y Staff Médico | Instituto Mex-Col-USA",
  description:
    "Equipo de directores y profesionales médicos expertos en medicina estética del Instituto Mex-Col-USA en USA, México y Colombia.",
  alternates: {
    canonical: "https://www.institutomexcolusa.com/staff/",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(directorGeneralJsonLd),
        }}
      />
      <StaffClient />
    </>
  );
}
