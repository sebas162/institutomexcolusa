import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Aviso de Privacidad | Instituto Mex-Col-USA",
  description:
    "Consulta qué datos personales recaba el Instituto Mex-Col-USA, con qué finalidades los usa, cómo los protege y cómo ejercer tus derechos ARCO.",
  alternates: {
    canonical: "https://www.institutomexcolusa.com/privacy/",
  },
};

export default function PrivacyLayout({ children }: { children: ReactNode }) {
  return children;
}
