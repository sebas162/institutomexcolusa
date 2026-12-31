import ClientPage from "./ClientPage";
import type { Metadata } from "next";
import { translations } from "@/lib/i18n";
import { resolveHeroImage } from "@/lib/utils/hero-image-resolver";

type Props = {
  params: Promise<{ slug: string }>;
};

const baseUrl = "https://www.institutomexcolusa.com";

// Solo existen los cursos de generateStaticParams; cualquier otro slug da 404.
export const dynamicParams = false;

const MAX_DESCRIPTION = 155;

// Recorta en el último espacio para no partir palabras.
function truncate(text: string) {
  if (text.length <= MAX_DESCRIPTION) return text;
  return `${text.slice(0, MAX_DESCRIPTION).replace(/\s+\S*$/, "")}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const courseDetails = (
    translations.es.academicPrograms.countries.usa.courseDetails as any
  )?.[slug];

  return {
    title:
      courseDetails.seoTitle ||
      `${courseDetails.title} (USA) | Instituto Mex-Col-USA`,
    description:
      courseDetails.seoDescription ||
      truncate(courseDetails.description || courseDetails.subtitle),
    alternates: {
      canonical: `${baseUrl}/academic-programs/usa/${slug}/`,
    },
  };
}
export async function generateStaticParams() {
  return [
    { slug: "master-class-facial-harmonization" },
    { slug: "intravenous-therapy-chelation" },
    { slug: "mini-lifting-usa" },
    { slug: "phlebotomy-course" },
    { slug: "3d-gluteal-remodeling-course" },
    { slug: "advanced-regenerative-medicine-course" },
  ];
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const courseDetails = (
    translations.es.academicPrograms.countries.usa.courseDetails as any
  )?.[slug];

  // Cursos con contenido SEO propio (seoTitle): BreadcrumbList como objeto
  // aparte. Los demás conservan exactamente la estructura anterior.
  const separateBreadcrumb = Boolean(courseDetails?.seoTitle);
  const venue = courseDetails?.venue;
  const faq = courseDetails?.faq;

  const breadcrumbList = courseDetails
    ? {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: `${baseUrl}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Programas Académicos",
            item: `${baseUrl}/academic-programs/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: courseDetails.title,
            item: `${baseUrl}/academic-programs/usa/${slug}/`,
          },
        ],
      }
    : null;

  const courseJsonLd = courseDetails
    ? {
        "@context": "https://schema.org",
        "@type": "Course",
        name: courseDetails.title,
        description: courseDetails.description || courseDetails.subtitle,
        provider: {
          "@type": "Organization",
          name: "Instituto Mex-Col-USA",
          sameAs: "https://www.institutomexcolusa.com/",
        },
        image: `${baseUrl}${resolveHeroImage(slug, "usa").src}`,
        // Idioma del curso si el curso lo declara (inLanguage).
        ...(courseDetails.inLanguage ? { inLanguage: courseDetails.inLanguage } : {}),
        ...(separateBreadcrumb ? {} : { breadcrumb: breadcrumbList }),
        ...(courseDetails.duration
          ? {
              hasCourseInstance: {
                "@type": "CourseInstance",
                courseWorkload: courseDetails.duration,
                // Curso online: sin location aunque tenga oficinas (venue).
                ...(courseDetails.courseMode === "Online"
                  ? { courseMode: "Online" }
                  : venue
                  ? {
                      courseMode: "Onsite",
                      location: {
                        "@type": "Place",
                        name: venue.name,
                        address: {
                          "@type": "PostalAddress",
                          ...venue.postalAddress,
                        },
                      },
                    }
                  : {}),
              },
            }
          : {}),
      }
    : null;

  const faqJsonLd = faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item: { question: string; answer: string }) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      }
    : null;

  const jsonLdObjects = [
    courseJsonLd,
    separateBreadcrumb && breadcrumbList
      ? { "@context": "https://schema.org", ...breadcrumbList }
      : null,
    faqJsonLd,
  ].filter(Boolean);

  return (
    <>
      {jsonLdObjects.map((obj, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }}
        />
      ))}
      <ClientPage slug={slug} />
    </>
  );
}
