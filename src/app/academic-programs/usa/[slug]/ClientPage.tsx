"use client";
import Image from "next/image";
import Link from "next/link";
import { OptimizedImage } from "@/components/OptimizedImage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Clock,
  Calendar,
  MapPin,
  DollarSign,
  Users,
  CheckCircle2,
  GraduationCap,
  ArrowLeft,
  Award,
  BookOpen,
  Target,
  ShieldCheck,
  Play,
  MessageCircle,
  Package,
  ClipboardList,
  CreditCard,
  ChevronDown,
  Navigation,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { formatText } from "@/lib/utils/text-formatting";
import { AccreditationCards } from "@/components/shared/AccreditationCards";
import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";
import LogoUSAVerde from "@/assets/logo-sello-blanco2.png";
import { resolveHeroImage } from "@/lib/utils/hero-image-resolver";
import { useAutoPauseVideos } from "@/hooks/use-auto-pause-videos";
import { useIsMobile } from "@/hooks/use-mobile";
import { useRef } from "react";
import { TECHNIQUE_ICONS } from "@/components/shared/TechniqueIcons";

// Dynamic imports for below-the-fold components
const ProductsMarquee = dynamic(
  () => import("@/components/shared/ProductsMarquee"),
  {
    loading: () => (
      <div className="min-h-[150px] animate-pulse bg-muted rounded-lg" />
    ),
    ssr: false,
  },
);

export default function ClientPage({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const t = translations[language].academicPrograms;
  const courseDetails = (t.countries.usa.courseDetails as any)?.[slug];
  const hasTrackedViewContent = useRef(false);

  useAutoPauseVideos();
  const isMobile = useIsMobile();

  if (!courseDetails) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4">Course not found</h1>
        <Button asChild>
          <Link href="/academic-programs?country=usa">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Programs
          </Link>
        </Button>
      </div>
    );
  }

  // Hero ajustado solo para cursos con seoLine; los demás cursos conservan
  // exactamente las clases de antes.
  const hasSeoHero = Boolean((courseDetails as any).seoLine);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section
        /* className="relative overflow-hidden"
        style={{ height: "458.14px" }} */
        className={
          hasSeoHero
            ? "relative w-full section-modern min-h-[500px] sm:min-h-[600px] md:min-h-screen md:flex md:flex-col -mt-16"
            : "relative w-full section-modern min-h-[500px] sm:min-h-[600px] md:h-screen -mt-16"
        }
      >
        <div className="absolute inset-0">
          <OptimizedImage
            src={resolveHeroImage(slug, "usa")}
            alt={courseDetails.title}
            className="absolute inset-0 w-full h-full object-cover"
            priority
            fetchPriority="high"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>
        <div
          className={
            hasSeoHero
              ? "container mx-auto px-4 relative z-10 h-full flex flex-col md:flex-1"
              : "container mx-auto px-4 relative z-10 h-full flex flex-col"
          }
        >
          <div className="flex items-center justify-between pt-4 md:pt-8 lg:pt-6 pr-4 md:pr-4 lg:pr-6">
            <Button
              asChild
              variant="ghost"
              className="mt-12 text-white hover:text-white hover:bg-white/20 border border-white/20 hover:border-white/40 transition-all duration-300"
            >
              <Link href="/academic-programs?country=usa">
                <ArrowLeft className="h-4 w-4" />
                {language === "es" ? "Volver a Programas" : "Back to Programs"}
              </Link>
            </Button>
            <div className="relative w-20 h-20 mt-12 md:w-32 md:h-32 lg:w-36 lg:h-36">
              <Image
                src={LogoUSAVerde}
                alt="Instituto MexCol USA Logo"
                fill
                className="object-contain drop-shadow-2xl mt-6"
                loading="lazy"
                sizes="(max-width: 768px) 80px, 144px"
              />
            </div>
          </div>
          <div
            className={
              hasSeoHero
                ? "mt-32 md:mt-auto flex flex-col text-white gap-3 pb-6 md:pb-16 lg:pb-20 ml-5"
                : "mt-60 md:mt-auto flex flex-col text-white gap-3 pb-6 md:pb-12 lg:pb-16 ml-5"
            }
          >
            <Badge className="w-fit bg-primary text-primary-foreground">
              <MapPin className="mr-1 h-3 w-3" />
              USA
            </Badge>
            <div
              className={
                hasSeoHero
                  ? "flex flex-col gap-3 w-full px-4 sm:px-6 md:px-0 md:max-w-4xl"
                  : "flex flex-col gap-3 w-full px-4 sm:px-6 md:px-0 md:max-w-3xl"
              }
            >
              <h1 className="font-headline text-[26px] md:text-3xl lg:text-4xl font-bold tracking-tight leading-tight text-balance">
                {courseDetails.title}
              </h1>
              {(courseDetails as any).seoLine && (
                <p className="text-[15px] md:text-lg md:max-w-3xl text-white leading-relaxed drop-shadow-md">
                  {(courseDetails as any).seoLine}
                </p>
              )}
              {(courseDetails as any).techniques && (
                <nav
                  aria-label={language === "es" ? "Técnicas del curso" : "Course techniques"}
                  className="flex flex-wrap gap-2 pt-1"
                >
                  {(courseDetails as any).techniques.map((technique: any) => (
                    <a
                      key={technique.id}
                      href={`#${technique.id}`}
                      className="inline-flex items-center rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/25 hover:border-white/60"
                    >
                      {technique.chip || technique.name}
                    </a>
                  ))}
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar - First on mobile, second on desktop */}
          <div className="lg:col-span-1 order-1 lg:order-2 space-y-8">
            {slug === "intravenous-therapy-chelation" && (
              <div className="video-wrapper">
                <video
                  key={slug}
                  autoPlay={!isMobile}
                  preload="metadata"
                  playsInline
                  controls
                  className="video-sidebar"
                  data-autopause-video
                >
                  <source
                    src="/video-cursos/mex-col-suero.mp4"
                    type="video/mp4"
                  />
                  {language === "es"
                    ? "Tu navegador no soporta la reproducción de video."
                    : "Your browser does not support video playback."}
                </video>
              </div>
            )}
            {slug === "master-class-facial-harmonization" && (
              <div className="video-wrapper">
                <video
                  key={slug}
                  autoPlay={!isMobile}
                  preload="metadata"
                  playsInline
                  controls
                  className="video-sidebar"
                  data-autopause-video
                >
                  <source
                    src="/video-cursos/mex-col-master.mp4"
                    type="video/mp4"
                  />
                  {language === "es"
                    ? "Tu navegador no soporta la reproducción de video."
                    : "Your browser does not support video playback."}
                </video>
              </div>
            )}
            <Card className="lg:sticky lg:top-4">
              <CardHeader>
                <CardTitle>
                  {language === "es"
                    ? "Información del Curso"
                    : "Course Information"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(courseDetails as any).format && (
                  <div className="flex items-start gap-3">
                    <BookOpen className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">
                        {language === "es" ? "Formato" : "Format"}
                      </p>
                      <p className="text-sm text-[#475569]">
                        {(courseDetails as any).format}
                      </p>
                    </div>
                  </div>
                )}

                {courseDetails.duration && (
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">
                        {language === "es" ? "Duración" : "Duration"}
                      </p>
                      <p className="text-sm text-[#475569]">
                        {courseDetails.duration}
                      </p>
                    </div>
                  </div>
                )}

                {courseDetails.schedule && (
                  <div className="flex items-start gap-3">
                    <Calendar className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">
                        {language === "es" ? "Horario" : "Schedule"}
                      </p>
                      <p className="text-sm text-[#475569]">
                        {courseDetails.schedule}
                      </p>
                    </div>
                  </div>
                )}

                {courseDetails.location &&
                  (slug === "phlebotomy-course" ||
                    slug === "mini-lifting-usa" ||
                    slug === "master-class-facial-harmonization" ||
                    slug === "3d-gluteal-remodeling-course") && (
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold">
                          {language === "es" ? "Ubicación" : "Location"}
                        </p>
                        <p className="text-sm text-[#475569]">
                          {courseDetails.location}
                        </p>
                      </div>
                    </div>
                  )}

                {(courseDetails as any).certification && (
                  <div className="flex items-start gap-3">
                    <Award className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">
                        {language === "es" ? "Certificación" : "Certification"}
                      </p>
                      <p className="text-sm text-[#475569]">
                        {(courseDetails as any).certification}
                      </p>
                    </div>
                  </div>
                )}

                {(courseDetails as any).idCard && (
                  <div className="flex items-start gap-3">
                    <CreditCard className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold">
                        {language === "es" ? "ID Card" : "ID Card"}
                      </p>
                      <p className="text-sm text-[#475569]">
                        {(courseDetails as any).idCard}
                      </p>
                    </div>
                  </div>
                )}

                <Separator />

                {/* Inverted buttons: WhatsApp first, Enroll second */}
                {(() => {
                  const whatsappUrl = `https://wa.me/${
                    language === "es" ? "5215566308602" : "14074540524"
                  }?text=${encodeURIComponent(
                    language === "es"
                      ? slug === "mini-lifting-usa"
                        ? `¡Hola! estoy interesado en el ${courseDetails.title} de Colombia`
                        : `Hola, estoy interesado en el ${courseDetails.title} de Estados Unidos`
                      : `Hello! I would love to receive more information about the ${courseDetails.title} from ${slug === "mini-lifting-usa" ? "Colombia" : "USA"}`,
                  )}`;

                  return (
                    <Button className="w-full btn-modern" size="lg" asChild>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaWhatsapp className="w-7 h-7 mr-2" />
                        {language === "es"
                          ? "Solicitar Información"
                          : "Request Information"}
                      </a>
                    </Button>
                  );
                })()}

                <Button variant="outline" className="w-full" size="lg" asChild>
                  <Link href="/contact">
                    {language === "es" ? "Inscribirse Ahora" : "Enroll Now"}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8 order-2 lg:order-1">
            {/* Target Audience */}
            {(courseDetails as any).targetAudience && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-6 w-6 text-primary" />
                    {(courseDetails as any).targetAudience.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-primary/10 rounded-lg">
                    <p className="text-2xl font-bold text-[#1F2937] text-center">
                      {(courseDetails as any).targetAudience.highlighted}
                    </p>
                  </div>
                  <div className="space-y-3">
                    {(courseDetails as any).targetAudience.description
                      .split("\n\n")
                      .map((paragraph: string, idx: number) => (
                        <p
                          key={idx}
                          className="text-sm text-[#475569] leading-relaxed"
                        >
                          {formatText(paragraph)}
                        </p>
                      ))}
                  </div>
                  {/* Aviso regulatorio opcional (regulatoryNotice) */}
                  {(courseDetails as any).regulatoryNotice && (
                    <div className="space-y-3">
                      {(courseDetails as any).regulatoryNotice.map(
                        (paragraph: string, idx: number) => (
                          <p
                            key={idx}
                            className="text-sm text-[#475569] leading-relaxed"
                          >
                            {formatText(paragraph)}
                          </p>
                        ),
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Learning Objectives */}
            {courseDetails.objectives && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-6 w-6 text-primary" />
                    {language === "es"
                      ? "Objetivos de Aprendizaje"
                      : "Learning Objectives"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {courseDetails.objectives.map(
                      (objective: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span className="text-sm text-[#475569] pt-0.5">
                            {objective}
                          </span>
                        </li>
                      ),
                    )}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Estructura con técnicas propias y sin curriculum (p. ej. glúteos 3D):
                mismo bloque que México. */}
            {(courseDetails as any).techniques && !courseDetails.curriculum && (
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {language === "es"
                      ? "Estructura del curso"
                      : "Course structure"}
                  </h2>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="border-l-2 border-primary/30 pl-4 space-y-6">
                    {/* La etiqueta solo en cursos con técnicas propias; si las
                        técnicas son días del temario, cada día trae su título. */}
                    {!(courseDetails as any).techniques.some(
                      (technique: any) => technique.heading,
                    ) && (
                      <p className="font-semibold text-[#475569]">
                        {(courseDetails as any).structureLabel ||
                          (language === "es"
                            ? "Teórico y práctico"
                            : "Theoretical and practical")}
                      </p>
                    )}
                    {(courseDetails as any).structureIntro && (
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {formatText((courseDetails as any).structureIntro)}
                      </p>
                    )}
                    {(courseDetails as any).techniques.map((technique: any) => {
                      const Icon = TECHNIQUE_ICONS[technique.icon] || Target;
                      // Técnica que es un día del temario: título y texto tal
                      // cual del curriculum, un párrafo por cada salto doble.
                      const module =
                        technique.heading &&
                        courseDetails.curriculum?.find(
                          (item: any) => item.title === technique.heading,
                        );
                      if (module) {
                        return (
                          <div key={technique.id} className="space-y-3">
                            <h3
                              id={technique.id}
                              className="scroll-mt-32 text-lg font-semibold text-[#1F2937] flex items-center gap-2"
                            >
                              <Icon className="h-6 w-6 text-primary" />
                              {module.title}
                            </h3>
                            {module.topics
                              .flatMap((topic: string) => topic.split(/\n\n/))
                              .map((paragraph: string, idx: number) => (
                                <p
                                  key={idx}
                                  className="text-sm text-[#475569] leading-relaxed"
                                >
                                  {formatText(paragraph.trim())}
                                </p>
                              ))}
                          </div>
                        );
                      }
                      return (
                        <div key={technique.id} className="space-y-3">
                          <h3
                            id={technique.id}
                            className="scroll-mt-32 text-lg font-semibold text-[#1F2937] flex items-center gap-2"
                          >
                            <Icon className="h-6 w-6 text-primary" />
                            {technique.name}
                          </h3>
                          {technique.lead && (
                            <p className="text-sm text-[#475569] leading-relaxed">
                              {technique.lead}
                            </p>
                          )}
                          {technique.zones && technique.zones.length > 0 && (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {technique.zones.map((zone: string, idx: number) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-sm text-[#475569]"
                                >
                                  <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                  <span>{zone}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                    {(courseDetails as any).structureNote && (
                      <p className="text-sm text-[#475569] leading-relaxed">
                        {formatText((courseDetails as any).structureNote)}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Course structure with techniques: mismo markup que México;
                el texto sale tal cual del curriculum original del curso. */}
            {(courseDetails as any).techniques && courseDetails.curriculum && (
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {language === "es"
                      ? "Estructura del curso"
                      : "Course structure"}
                  </h2>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Técnicas que son días completos del temario (su heading es
                      el título del bloque): como Sueroterapia México, título del
                      día sin asteriscos y su texto en párrafos. */}
                  {(courseDetails as any).techniques.some((technique: any) =>
                    courseDetails.curriculum.some(
                      (module: any) => module.title === technique.heading,
                    ),
                  ) ? (
                    <div className="border-l-2 border-primary/30 pl-4 space-y-6">
                      {(courseDetails as any).techniques.map((technique: any) => {
                        const module = courseDetails.curriculum.find(
                          (item: any) => item.title === technique.heading,
                        );
                        if (!module) return null;
                        const Icon = TECHNIQUE_ICONS[technique.icon] || Target;
                        return (
                          <div key={technique.id} className="space-y-3">
                            <h3
                              id={technique.id}
                              className="scroll-mt-32 text-lg font-semibold text-[#1F2937] flex items-center gap-2"
                            >
                              <Icon className="h-6 w-6 text-primary" />
                              {module.title.replace(/\*\*/g, "")}
                            </h3>
                            {module.topics
                              .flatMap((topic: string) => topic.split(/\n\n/))
                              .map((paragraph: string, idx: number) => (
                                <p
                                  key={idx}
                                  className="text-sm text-[#475569] leading-relaxed"
                                >
                                  {formatText(paragraph.trim())}
                                </p>
                              ))}
                          </div>
                        );
                      })}
                    </div>
                  ) : courseDetails.curriculum.map((day: any, dayIdx: number) => {
                    const techniques = (courseDetails as any).techniques;
                    const findTechnique = (topic: string) =>
                      techniques.find((item: any) => item.heading === topic);
                    const hasTechniques = day.topics.some((topic: string) =>
                      findTechnique(topic),
                    );
                    // Día sin técnicas (Día 2): el primer punto como párrafo,
                    // igual que la frase de entrada del Día 1; el resto con check.
                    if (!hasTechniques) {
                      const [firstTopic, ...restTopics] = day.topics;
                      return (
                        <div
                          key={dayIdx}
                          className="border-l-2 border-primary/30 pl-4 space-y-6"
                        >
                          <p className="font-semibold text-[#475569]">
                            {day.title}
                          </p>
                          {firstTopic && (
                            <p className="text-sm text-[#475569] leading-relaxed">
                              {formatText(firstTopic.trim())}
                            </p>
                          )}
                          <ul className="grid grid-cols-1 gap-2">
                            {restTopics.map((topic: string, idx: number) => (
                              <li
                                key={idx}
                                className="flex items-start gap-2 text-sm text-[#475569]"
                              >
                                <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                <span>{formatText(topic.trim())}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    }
                    // Día con técnicas (Día 1): frase de entrada y, por cada
                    // técnica, su frase y sus zonas, en el orden del original.
                    const intro: string[] = [];
                    const groups: { technique: any; lead?: string; zones: string[] }[] = [];
                    day.topics.forEach((topic: string) => {
                      const technique = findTechnique(topic);
                      if (technique) {
                        groups.push({ technique, zones: [] });
                      } else if (groups.length === 0) {
                        intro.push(topic.trim());
                      } else {
                        const group = groups[groups.length - 1];
                        if (group.lead === undefined) group.lead = topic.trim();
                        else group.zones.push(topic.trim());
                      }
                    });
                    return (
                      <div
                        key={dayIdx}
                        className="border-l-2 border-primary/30 pl-4 space-y-6"
                      >
                        <p className="font-semibold text-[#475569]">
                          {day.title}
                        </p>
                        {intro.map((text, idx) => (
                          <p
                            key={idx}
                            className="text-sm text-[#475569] leading-relaxed"
                          >
                            {formatText(text)}
                          </p>
                        ))}
                        {groups.map(({ technique, lead, zones }) => {
                          const Icon = TECHNIQUE_ICONS[technique.icon] || Target;
                          return (
                            <div key={technique.id} className="space-y-3">
                              <h3
                                id={technique.id}
                                className="scroll-mt-32 text-lg font-semibold text-[#1F2937] flex items-center gap-2"
                              >
                                <Icon className="h-6 w-6 text-primary" />
                                {technique.heading.replace(/\*\*/g, "")}
                              </h3>
                              {lead && (
                                <p className="text-sm text-[#475569] leading-relaxed">
                                  {formatText(lead)}
                                </p>
                              )}
                              {zones.length > 0 && (
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {zones.map((zone, idx) => (
                                    <li
                                      key={idx}
                                      className="flex items-start gap-2 text-sm text-[#475569]"
                                    >
                                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                                      <span>{formatText(zone)}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            )}

            {/* Temario de un solo bloque: mismo diseño que México, sin repetir
                el título del bloque; sus párrafos tal cual. */}
            {(courseDetails as any).structureSingleBlock &&
              courseDetails.curriculum && (
                <Card>
                  <CardHeader>
                    <h2 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
                      <GraduationCap className="h-6 w-6 text-primary" />
                      {language === "es"
                        ? "Estructura del curso"
                        : "Course structure"}
                    </h2>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="border-l-2 border-primary/30 pl-4 space-y-6">
                      <div className="space-y-3">
                        {courseDetails.curriculum
                          .flatMap((module: any) => module.topics)
                          .flatMap((topic: string) => topic.split(/\n\n/))
                          .map((paragraph: string, idx: number) => (
                            <p
                              key={idx}
                              className="text-sm text-[#475569] leading-relaxed"
                            >
                              {formatText(paragraph.trim())}
                            </p>
                          ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

            {/* Curriculum */}
            {!(courseDetails as any).techniques &&
              !(courseDetails as any).structureSingleBlock &&
              courseDetails.curriculum && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    {language === "es"
                      ? "Estructura del curso"
                      : "Course structure"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {courseDetails.curriculum.map((module: any, idx: number) => (
                    <div
                      key={idx}
                      className="border-l-2 border-primary/30 pl-4"
                    >
                      <h4 className="font-semibold text-[#475569] mb-2">
                        {module.title.startsWith("**")
                          ? formatText(module.title)
                          : module.title}
                      </h4>
                      <ul className="space-y-1">
                        {module.topics.map(
                          (topic: string, topicIdx: number) => {
                            const previousTopic =
                              topicIdx > 0 ? module.topics[topicIdx - 1] : "";
                            const hasNewLines =
                              previousTopic &&
                              (previousTopic.includes("\\n\\n") ||
                                previousTopic.includes("\n\n") ||
                                previousTopic.endsWith("\\n\\n") ||
                                previousTopic.endsWith("\n\n"));
                            const isNewSection =
                              topic.startsWith("**") && topicIdx > 0;
                            const hasSpacing = hasNewLines || isNewSection;
                            const isLongText =
                              topic.includes("\n") && topic.length > 200;
                            const isLongParagraph =
                              topic.length > 200 && !topic.includes("\n");
                            const startsWithNewline = topic.startsWith("\n");
                            const startsWithNumber = /^\d+\./.test(
                              topic.trim(),
                            );
                            const showBullet =
                              topicIdx !== 0 &&
                              !topic.startsWith("**") &&
                              !topic.includes(
                                "Master modeling techniques in:",
                              ) &&
                              !topic.includes(
                                "Master modeling techniques for:",
                              ) &&
                              !topic.includes(
                                "Domina técnicas de modelado en:",
                              ) &&
                              !topic.includes(
                                "Learn to relax facial muscles to prevent and treat expression lines in:",
                              ) &&
                              !topic.includes(
                                "Aprende a relajar los músculos faciales para prevenir y tratar líneas de expresión en:",
                              ) &&
                              !topic.includes(
                                "Apply rejuvenation protocols with immediate lifting effect in:",
                              ) &&
                              !topic.includes(
                                "Apply rejuvenation protocols with immediate lifting effect for:",
                              ) &&
                              !topic.includes(
                                "Apply rejuvenation protocols with **immediate lifting effect** for:",
                              ) &&
                              !topic.includes(
                                "Aplica protocolos de rejuvenecimiento con efecto lifting inmediato en:",
                              ) &&
                              !topic.includes(
                                "Know the main biostimulators available in the market and their application in:",
                              ) &&
                              !topic.includes(
                                "Conoce los principales bioestimuladores disponibles en el mercado y su aplicación en:",
                              ) &&
                              !topic.includes(
                                "Learn about the main bio-stimulators available in the market and their application in:",
                              ) &&
                              !topic.includes(
                                "Discover the main biostimulators available on the market and their application for:",
                              ) &&
                              !isLongText &&
                              !isLongParagraph &&
                              !startsWithNewline &&
                              !startsWithNumber;
                            return (
                              <li
                                key={topicIdx}
                                className={`text-sm ${
                                  isLongText || isLongParagraph
                                    ? "block"
                                    : "flex items-start gap-2"
                                } ${
                                  topicIdx === 0 &&
                                  !isLongText &&
                                  !isLongParagraph
                                    ? "text-[#475569] font-semibold"
                                    : "text-[#475569]"
                                } ${hasSpacing ? "!mt-8" : ""} ${
                                  startsWithNumber || isLongParagraph
                                    ? "list-none"
                                    : ""
                                }`}
                              >
                                {showBullet && (
                                  <span className="text-[#475569]">•</span>
                                )}
                                <span
                                  className={`${
                                    topicIdx === 0 && !isLongText ? "" : ""
                                  } whitespace-pre-line`}
                                >
                                  {formatText(topic)}
                                </span>
                              </li>
                            );
                          },
                        )}
                      </ul>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Includes */}
            {(courseDetails as any).includes && (
              <Card className="border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-6 w-6 text-primary" />
                    {language === "es" ? "El Curso Incluye" : "Course Includes"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {(courseDetails as any).includes.map(
                      (item: string, idx: number) => {
                        const isBulletItem = item.startsWith("•");
                        const displayText = isBulletItem
                          ? item.substring(2)
                          : item;
                        const isTitle =
                          !isBulletItem &&
                          (displayText.includes(
                            "**Digital Support Material**",
                          ) ||
                            displayText.includes(
                              "**Material de Apoyo Digital**",
                            ) ||
                            displayText.includes(
                              "**Exclusive Audiovisual Content:**",
                            ) ||
                            displayText.includes(
                              "**Contenido Audiovisual Exclusivo:**",
                            ));
                        const isIntroText =
                          !isBulletItem &&
                          !isTitle &&
                          (displayText.includes("At the end of the course") ||
                            displayText.includes("Al finalizar el curso"));
                        const isFinalText =
                          !isBulletItem && displayText.startsWith("✨");
                        const showIcon =
                          !isTitle &&
                          !isIntroText &&
                          !isFinalText &&
                          !isBulletItem;

                        return (
                          <li
                            key={idx}
                            className={
                              isBulletItem
                                ? "flex items-start gap-2 text-sm ml-6"
                                : isTitle
                                  ? "flex items-start gap-2 text-sm font-semibold"
                                  : "flex items-start gap-2 text-sm"
                            }
                          >
                            {isBulletItem && (
                              <span className="text-[#475569] mt-0.5 flex-shrink-0 font-bold">
                                •
                              </span>
                            )}
                            {showIcon && (
                              <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            )}
                            <span
                              className={`text-[#475569] ${
                                isTitle || isIntroText || isFinalText
                                  ? "whitespace-pre-line"
                                  : ""
                              }`}
                            >
                              {formatText(displayText)}
                            </span>
                          </li>
                        );
                      },
                    )}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Accreditations */}
            {(courseDetails as any).accreditations && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-6 w-6 text-primary" />
                    {language === "es"
                      ? "Avales y Respaldos"
                      : "Accreditations"}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <AccreditationCards
                    items={(courseDetails as any).accreditations}
                  />
                </CardContent>
              </Card>
            )}

            {/* Product Quality */}
            {(courseDetails as any).productQuality && (
              <Card className="border-primary/20 overflow-hidden">
                <CardHeader className="bg-primary/5">
                  <CardTitle className="flex items-center gap-2">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                    {(courseDetails as any).productQuality.title ||
                      (language === "es"
                        ? "Productos de Calidad y Seguridad Garantizada"
                        : "Quality Products and Guaranteed Safety")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 pt-6">
                  {(courseDetails as any).productQuality.description && (
                    <div className="text-sm text-[#475569] leading-relaxed whitespace-pre-line">
                      {formatText(
                        (courseDetails as any).productQuality.description,
                      )}
                    </div>
                  )}

                  {/* Products Carousel - Only show if there are certifications */}
                  {(courseDetails as any).productQuality.certifications &&
                    (courseDetails as any).productQuality.certifications
                      .length > 0 && (
                      <div className="mt-8 -mx-6">
                        <ProductsMarquee />
                      </div>
                    )}
                </CardContent>
              </Card>
            )}

            {/* Testimonial Video */}
            {(courseDetails as any).testimonial && (
              <Card className="border-primary/20 overflow-hidden bg-background">
                <CardHeader className="text-center border-b bg-primary/10">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Play className="h-6 w-6 text-primary animate-pulse" />
                    <CardTitle className="text-2xl">
                      {(courseDetails as any).testimonial.title}
                    </CardTitle>
                  </div>
                  <p className="text-sm font-semibold text-[#475569]">
                    {(courseDetails as any).testimonial.subtitle}
                  </p>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <div
                    className="relative w-full overflow-hidden rounded-lg shadow-xl"
                    style={{ paddingBottom: "56.25%" }}
                  >
                    <iframe
                      className="absolute top-0 left-0 w-full h-full"
                      src={`https://www.youtube.com/embed/${
                        (courseDetails as any).testimonial.videoId
                      }`}
                      title="Course testimonial"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      style={{ border: 0 }}
                    />
                  </div>
                  <div className="flex items-center justify-center gap-2 pt-4">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className="w-5 h-5 text-yellow-400 fill-current"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-[#475569]">
                      {language === "es"
                        ? "Testimonio Verificado"
                        : "Verified Testimonial"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Venue */}
            {(courseDetails as any).venue && (
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
                    <MapPin className="h-6 w-6 text-primary" />
                    {language === "es" ? "Sede" : "Location"}
                  </h2>
                </CardHeader>
                <CardContent className="space-y-1">
                  {(courseDetails as any).venueNote && (
                    <p className="pb-2 text-sm text-[#475569]">
                      {(courseDetails as any).venueNote}
                    </p>
                  )}
                  <p className="text-sm font-semibold text-[#1F2937]">
                    {(courseDetails as any).venue.name}
                  </p>
                  {(courseDetails as any).venue.address && (
                    <p className="text-sm text-[#475569]">
                      {(courseDetails as any).venue.address}
                    </p>
                  )}
                  {(courseDetails as any).venue.city && (
                    <p className="text-sm text-[#475569]">
                      {(courseDetails as any).venue.city}
                    </p>
                  )}
                  {(courseDetails as any).venue.address && (
                    <>
                      <iframe
                        src={`https://www.google.com/maps?q=${encodeURIComponent(
                          (courseDetails as any).venue.address,
                        )}&output=embed`}
                        title={language === "es" ? "Mapa de la sede" : "Location map"}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="!mt-4 block w-full h-[250px] md:h-[300px] rounded-lg border-0"
                      />
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          (courseDetails as any).venue.address,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="!mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                      >
                        <Navigation className="h-4 w-4" />
                        {language === "es" ? "Cómo llegar" : "Get directions"}
                      </a>
                    </>
                  )}
                </CardContent>
              </Card>
            )}

            {/* FAQ */}
            {(courseDetails as any).faq && (
              <Card>
                <CardHeader>
                  <h2 className="text-2xl font-semibold leading-none tracking-tight flex items-center gap-2">
                    <MessageCircle className="h-6 w-6 text-primary" />
                    {language === "es"
                      ? "Preguntas frecuentes"
                      : "Frequently asked questions"}
                  </h2>
                </CardHeader>
                <CardContent className="divide-y">
                  {(courseDetails as any).faq.map((item: any, idx: number) => (
                    <details key={idx} className="group py-3">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-[#1F2937] [&::-webkit-details-marker]:hidden">
                        <h3>{item.question}</h3>
                        <ChevronDown className="h-4 w-4 flex-shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <p className="pt-2 text-sm text-[#475569] leading-relaxed">
                        {item.answer}
                      </p>
                    </details>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Duplicated Quick Info Buttons at the end - Mobile UX improvement */}
        <div className="mt-12 lg:hidden">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <Button className="w-full btn-modern" size="lg" asChild>
                <a
                  href={`https://wa.me/${
                    language === "es" ? "5215566308602" : "14074540524"
                  }?text=${encodeURIComponent(
                    language === "es"
                      ? slug === "mini-lifting-usa"
                        ? `¡Hola! estoy interesado en el ${courseDetails.title} de Colombia`
                        : `Hola, estoy interesado en el ${courseDetails.title} de Estados Unidos`
                      : `Hello! I would love to receive more information about the ${courseDetails.title} from ${slug === "mini-lifting-usa" ? "Colombia" : "USA"}`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp className="w-7 h-7 mr-2" />
                  {language === "es"
                    ? "Solicitar Información"
                    : "Request Information"}
                </a>
              </Button>

              <Button variant="outline" className="w-full" size="lg" asChild>
                <Link href="/contact">
                  {language === "es" ? "Inscribirse Ahora" : "Enroll Now"}
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Back to Programs Button at the end */}
        <div className="mt-12 text-center">
          <Link
            href="/academic-programs?country=usa"
            className="inline-flex items-center gap-2 text-foreground hover:text-[#10b981] transition-colors duration-200 underline-offset-4 hover:underline decoration-[#10b981]"
          >
            <ArrowLeft className="h-4 w-4" />
            {language === "es" ? "Volver a Programas" : "Back to Programs"}
          </Link>
        </div>
      </div>
    </div>
  );
}
