import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { referenceProjects, projectsIntro } from "./content";
import { Kicker, Lead, buttonClass } from "./SectionHeading";

/** Ana sayfada gösterilen referans sayısı; tamamı /projeler sayfasında. */
const HOME_REFERENCE_COUNT = 4;
const homeReferences = referenceProjects.slice(0, HOME_REFERENCE_COUNT);

/** Başlığın yanındaki önceki yıllar: eskidikçe silikleşir. Yalnızca görsel; o yıllara ait proje yok. */
const PAST_YEAR_OPACITY = [0.3, 0.17, 0.09, 0.04];

export function ProjectsIntro({
  headingId,
  as = "h2",
}: {
  headingId: string;
  as?: "h1" | "h2";
}) {
  const Heading = as;
  const { year, title } = projectsIntro;
  return (
    <div>
      <Kicker dark>Referanslar</Kicker>
      <Heading
        id={headingId}
        className="mt-6 flex flex-wrap items-baseline gap-x-[0.6em] gap-y-1 font-display text-[clamp(30px,3.1vw,42px)] font-bold leading-[1.1] tracking-[-0.02em] text-[#F2F2F2]"
      >
        <span>
          {year} {title}
        </span>
        <span aria-hidden="true" className="flex gap-x-[0.6em] tabular-nums">
          {PAST_YEAR_OPACITY.map((opacity, i) => (
            <span key={i} style={{ opacity }}>
              {year - i - 1}
            </span>
          ))}
        </span>
      </Heading>
      <Lead dark>{projectsIntro.text}</Lead>
    </div>
  );
}

/** Stant görsellerinden önce: paylaşılanın tasarım tarafı olduğu, detayların firmaya özel kaldığı. */
export function ProjectsDisclosure() {
  const d = projectsIntro.disclosure;
  return (
    <aside
      aria-label="Paylaşılan projeler hakkında"
      className="grid gap-8 border border-lx-line-dark bg-lx-ink1 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10"
    >
      <div className="lg:col-span-5">
        <span aria-hidden="true" className="block h-[3px] w-10 bg-lx-red" />
        <p className="mt-5 text-balance font-display text-[20px] font-bold leading-snug text-[#F2F2F2] sm:text-[22px]">
          {d.title}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-lx-muted-dark">
          {d.text}
        </p>
      </div>
      <ul className="grid gap-px self-center border border-lx-line-dark bg-lx-line-dark sm:grid-cols-2 lg:col-span-7">
        {d.items.map((item, i) => (
          <li
            key={item}
            className={`flex items-start gap-3 bg-lx-ink1 px-5 py-4 text-[15px] leading-snug text-[#F2F2F2] ${
              i === d.items.length - 1 ? "sm:col-span-2" : ""
            }`}
          >
            <span className="mt-0.5 shrink-0 text-[12px] font-semibold tabular-nums text-lx-red">
              {String(i + 1).padStart(2, "0")}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** Ana sayfa: ilk referanslar, her firmadan üç görsel. */
export default function ProjectStories() {
  return (
    <section
      aria-labelledby="projeler-baslik"
      className="relative overflow-hidden bg-lx-ink py-24 text-white lg:py-32"
    >
      {/* Koyu yüzeyde kesilmiş dev X glifi (tasarım sistemi imzası) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-[8vw] -top-[14vw] select-none font-display text-[48vw] font-bold leading-none text-white opacity-[0.04]"
      >
        X
      </span>

      <div className="container relative mx-auto px-4 md:px-6">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <ProjectsIntro headingId="projeler-baslik" />
          <Link
            href="/projeler"
            className={`${buttonClass.outlineLight} self-start lg:self-auto`}
          >
            Tüm referanslar ({referenceProjects.length})
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12">
          <ProjectsDisclosure />
        </div>

        <ul className="mt-10 grid gap-6 lg:grid-cols-2">
          {homeReferences.map((project, i) => (
            <li key={project.slug}>
              <Link
                href={`/projeler#referans-${project.slug}`}
                className="group block border border-lx-line-dark bg-lx-ink1 transition-[border-color,transform] ease-brand [transition-duration:250ms] hover:-translate-y-0.5 hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lx-red"
              >
                {/* Üç görsel: solda büyük, sağda iki küçük */}
                <span className="grid h-[220px] grid-cols-3 grid-rows-2 gap-px bg-lx-line-dark sm:h-[280px]">
                  {project.images.map((image, j) => (
                    <span
                      key={image.src}
                      className={`relative overflow-hidden bg-lx-ink2 ${
                        j === 0 ? "col-span-2 row-span-2" : ""
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform ease-brand [transition-duration:450ms] group-hover:scale-[1.02]"
                      />
                    </span>
                  ))}
                </span>
                <span className="flex items-start justify-between gap-4 p-6">
                  <span>
                    <span className="block text-[13px] font-semibold tabular-nums text-lx-red">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-2 block font-display text-[20px] font-bold leading-snug text-[#F2F2F2]">
                      {project.client}
                    </span>
                    <span className="mt-1 block text-[15px] leading-snug text-lx-muted-dark">
                      {project.title}
                    </span>
                  </span>
                  <span className="mt-1 shrink-0 border border-lx-line-dark px-2.5 py-1 text-[12px] font-semibold text-lx-muted-dark">
                    {project.images.length} görsel
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[46rem] text-[14px] leading-relaxed text-lx-muted-dark">
          {projectsIntro.note}
        </p>
      </div>
    </section>
  );
}
