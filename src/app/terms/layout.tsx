import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Términos y Condiciones | Instituto Mex-Col-USA",
  description:
    "Términos y condiciones de los cursos del Instituto Mex-Col-USA: programación, costos, devoluciones, constancias, certificaciones y conducta del alumno.",
  alternates: {
    canonical: "https://www.institutomexcolusa.com/terms/",
  },
};

export default function TermsLayout({ children }: { children: ReactNode }) {
  return children;
}
