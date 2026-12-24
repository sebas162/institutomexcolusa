import { Fragment, type ReactNode } from "react";
import {
  Award,
  BadgeCheck,
  FileCheck,
  GraduationCap,
  IdCard,
} from "lucide-react";
import { formatText } from "@/lib/utils/text-formatting";

// Avales y Respaldos con diseño de credenciales, para todos los cursos.
// Lee el texto de los datos tal cual (sin modificarlo):
// - Une los elementos con \n\n y separa en bloques.
// - Si el primer bloque es solo un título en negritas ("Avales…" o
//   "Accreditations…"), no se muestra (ya está en el título de la tarjeta).
// - Credencial: bloque que empieza con "**Etiqueta:**" o "**Etiqueta**:"
//   (con o sin "• " delante).
// - Párrafos sin etiqueta antes de la primera credencial = introducción;
//   después de las credenciales = cierre.

type Credential = { label: string; description: string };

const TITLE_BLOCK = /^\*\*\s*(Avales|Accreditations)[^*]*\*\*$/i;
const CREDENTIAL_BLOCK =
  /^(?:•\s*)?\*\*([^*]+?)(?::\s*\*\*|\*\*\s*:)\s*([\s\S]*)$/;

function accreditationIcon(label: string) {
  if (/^(Constancia|Certificate of Attendance)/i.test(label)) return FileCheck;
  if (/^Diploma/i.test(label)) return GraduationCap;
  if (/^(Certificado|Certificate)/i.test(label)) return BadgeCheck;
  if (/^ID Card/i.test(label)) return IdCard;
  return Award;
}

// Pinta el texto con formatText; un porcentaje en negritas (p. ej. **80%**)
// va en verde y no se separa de la palabra anterior al cambiar de línea.
const PERCENT = /(\S+[ \t]+)?\*\*([^*]*%)\*\*/g;

function renderText(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  for (const match of text.matchAll(PERCENT)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      nodes.push(
        <Fragment key={key++}>
          {formatText(text.slice(lastIndex, start))}
        </Fragment>,
      );
    }
    const previousWord = match[1] ?? "";
    const percent = <strong className="text-primary">{match[2]}</strong>;
    if (/\s/.test(match[2].trim())) {
      // Negritas de varias palabras ("minimum score of 80%"): no se parten.
      nodes.push(
        <Fragment key={key++}>
          {previousWord}
          <span className="whitespace-nowrap">{percent}</span>
        </Fragment>,
      );
    } else {
      nodes.push(
        <span key={key++} className="whitespace-nowrap">
          {previousWord}
          {percent}
        </span>,
      );
    }
    lastIndex = start + match[0].length;
  }
  if (lastIndex < text.length) {
    nodes.push(
      <Fragment key={key++}>{formatText(text.slice(lastIndex))}</Fragment>,
    );
  }
  return nodes;
}

export function AccreditationCards({ items }: { items: string[] }) {
  const blocks = items
    .join("\n\n")
    .split(/\n\n+/)
    .map((block) => block.trim())
    .filter(Boolean);
  if (blocks.length > 0 && TITLE_BLOCK.test(blocks[0])) blocks.shift();

  const intro: string[] = [];
  const credentials: Credential[] = [];
  const closing: string[] = [];
  for (const block of blocks) {
    const credential = block.match(CREDENTIAL_BLOCK);
    if (credential) {
      credentials.push({
        label: credential[1].trim(),
        description: credential[2].trim(),
      });
    } else if (credentials.length === 0) {
      intro.push(block);
    } else {
      closing.push(block);
    }
  }

  const paragraph = "text-sm text-[#475569] leading-relaxed whitespace-pre-line";
  const row = "py-4 first:pt-0 last:pb-0";

  return (
    <div className="divide-y">
      {intro.length > 0 && (
        <div className={`${row} space-y-3`}>
          {intro.map((text, idx) => (
            <p key={idx} className={paragraph}>
              {renderText(text)}
            </p>
          ))}
        </div>
      )}
      {credentials.map((credential, idx) => {
        const Icon = accreditationIcon(credential.label);
        return (
          <div key={idx} className={`${row} flex items-start gap-3`}>
            <div className="h-9 w-9 rounded-full bg-primary/10 flex-shrink-0 flex items-center justify-center">
              <Icon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1F2937]">
                {credential.label}
              </p>
              {credential.description && (
                <p className={`${paragraph} mt-1`}>
                  {renderText(credential.description)}
                </p>
              )}
            </div>
          </div>
        );
      })}
      {closing.length > 0 && (
        <div className={`${row} space-y-3`}>
          {closing.map((text, idx) => (
            <p key={idx} className={paragraph}>
              {renderText(text)}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
