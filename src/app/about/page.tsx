import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "Conócenos | Instituto Mex-Col-USA",
  description:
    "Más de 15 años capacitando médicos en medicina estética en México, Colombia y Estados Unidos. Conoce nuestra misión, visión, avales y equipo.",
  alternates: {
    canonical: "https://www.institutomexcolusa.com/about/",
  },
};

export default function Page() {
  return <AboutClient />;
}
