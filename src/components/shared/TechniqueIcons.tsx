import type { ComponentType } from "react";
import {
  Bone,
  Box,
  ClipboardList,
  Dna,
  Droplets,
  ShieldCheck,
  Syringe,
  TestTube,
} from "lucide-react";

// Frasco/vial en el estilo de lucide (lucide-react no incluye uno).
export function VialIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="8" y="2" width="8" height="3" rx="1" />
      <path d="M10 5v2" />
      <path d="M14 5v2" />
      <path d="M9 7h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z" />
      <path d="M7 12h10" />
      <path d="M7 17h10" />
    </svg>
  );
}

// Íconos por técnica (campo `icon` de cada técnica en i18n).
export const TECHNIQUE_ICONS: Record<
  string,
  ComponentType<{ className?: string }>
> = {
  vial: VialIcon,
  syringe: Syringe,
  "test-tube": TestTube,
  droplets: Droplets,
  dna: Dna,
  clipboard: ClipboardList,
  bone: Bone,
  box: Box,
  "shield-check": ShieldCheck,
};
