"use client";

import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hero, phaseLinks, stages } from "./content";
import {
  detectQuality,
  qualityForced,
  simpleViewStored,
  storeSimpleView,
  useMediaQuery,
  useQuality,
  type Quality,
} from "./scene/quality";
import { setSceneTarget } from "./scene/store";
import { Kicker, buttonClass } from "./SectionHeading";

const ExhibitionScene = dynamic(() => import("./scene/ExhibitionScene"), {
  ssr: false,
  loading: () => null,
});

// Statik ana kareler: 3D yüklenirken, mobilde, hareket azaltmada ve hata durumunda kullanılır.
const posters = [0, 1, 2, 3, 4, 5].map((i) => `/images/maket/sahne-${i}.webp`);
const posterAlt = [
  "Fuar stantı, hizmet noktaları ve kırmızı süreç hattından oluşan maketin genel görünüşü",
  "Maketin üstten plan görünüşü: stant alanları ve hedef, öncelik, plan işaretleri",
  "Panellerin, ürün sunum alanının ve görüşme alanının yükseldiği stant maketi",
  "Konaklama, transfer, karşılama, ikram ve baskı noktalarının koordinasyon noktasına bağlandığı maket",
  "Işıkları yanan stantta ziyaretçi figürleri ve hizmet noktaları",
  "Sahadaki üç gözlem noktasının değerlendirme sayfalarına taşındığı maket",
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lx-red";

class SceneBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function PhaseRail({
  stage,
  dark,
  simple,
  onToggleSimple,
  compact = false,
}: {
  stage: number;
  dark: boolean;
  simple: boolean;
  onToggleSimple?: () => void;
  compact?: boolean;
}) {
  const activePhase =
    stage >= 5
      ? "Fuar sonrası"
      : stage === 4
        ? "Fuar zamanı"
        : stage >= 1
          ? "Fuar öncesi"
          : null;
  return (
    <nav
      aria-label="Süreç aşamaları"
      className={`flex flex-wrap items-center font-medium ${compact ? "gap-x-2.5 gap-y-1 text-[12px]" : "gap-x-4 gap-y-3 text-[14px] xl:gap-x-6"} ${dark ? "text-lx-muted-dark" : "text-lx-grey1"}`}
    >
      {phaseLinks.map((link, i) => {
        const active = activePhase === link.phase;
        return (
          <div
            key={link.phase}
            className={`flex items-center ${compact ? "gap-2.5" : "gap-4 xl:gap-6"}`}
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className={`h-px ${compact ? "w-3" : "w-5 xl:w-8"} ${dark ? "bg-lx-line-dark" : "bg-lx-line"}`}
              />
            )}
            <a
              href={link.href}
              aria-current={active ? "step" : undefined}
              className={`group inline-flex items-center ${compact ? "gap-1.5" : "gap-2.5"} py-1 transition-colors duration-150 ease-brand ${focusRing} ${
                active
                  ? dark
                    ? "text-white"
                    : "text-lx-ink"
                  : dark
                    ? "hover:text-white"
                    : "hover:text-lx-ink"
              }`}
            >
              <span
                aria-hidden="true"
                className={`${compact ? "h-1.5 w-1.5" : "h-2 w-2"} transition-colors duration-150 ${active ? "bg-lx-red" : dark ? "bg-lx-grey2" : "bg-lx-grey3"}`}
              />
              {link.phase}
            </a>
          </div>
        );
      })}
      {onToggleSimple && (
        <button
          type="button"
          onClick={onToggleSimple}
          className={`ml-auto py-1 text-[13px] underline decoration-1 underline-offset-4 transition-colors duration-150 ${focusRing} ${
            dark
              ? "text-lx-muted-dark hover:text-white"
              : "text-lx-grey1 hover:text-lx-ink"
          }`}
        >
          {simple ? "3D görünüm" : "Sade görünüm"}
        </button>
      )}
    </nav>
  );
}

export default function HomeNarrative() {
  const [quality, setQuality] = useQuality();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [sceneReady, setSceneReady] = useState(false);
  const [stage, setStage] = useState(0);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const blockRefs = useRef<(HTMLElement | null)[]>([]);
  const mobileSceneRef = useRef<HTMLDivElement>(null);

  const live = quality === "full" || quality === "light";
  const desktopLive = Boolean(isDesktop && live);
  const mobileLive = isDesktop === false && live;
  const simple = quality === "static";

  // Kaydırma → sahne ilerlemesi. Her blok üst kenarı bir sahne durağıdır.
  useEffect(() => {
    if (isDesktop === null) return;
    const mobile = !isDesktop;
    if (mobile && !mobileLive) {
      setSceneTarget(0);
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const wrapper = wrapperRef.current;
      const blocks = blockRefs.current.filter(Boolean) as HTMLElement[];
      if (!wrapper || blocks.length < 2) return;
      const origin = wrapper.getBoundingClientRect().top;
      const offsets = blocks.map((b) => b.getBoundingClientRect().top - origin);
      let scrolled = -origin;
      if (mobile) {
        // Mobil: maket üstte sabit, okuma alanı onun altında başlar. Bir bölüm
        // okuma alanının ortasına geldiğinde kendi sahnesi tamamlanmış olur.
        const sceneEl = mobileSceneRef.current;
        if (!sceneEl) return;
        const line =
          (parseFloat(getComputedStyle(sceneEl).top) || 0) +
          sceneEl.getBoundingClientRect().height;
        const reading = Math.max(1, window.innerHeight - line);
        scrolled = line - origin;
        const firstStage = offsets[1];
        for (let i = 1; i < offsets.length; i++) offsets[i] -= reading * 0.5;
        offsets[0] = firstStage - reading;
      }
      let progress = 0;
      const last = offsets.length - 1;
      if (scrolled >= offsets[last]) progress = 1;
      else {
        for (let i = 0; i < last; i++) {
          if (scrolled < offsets[i + 1]) {
            const local = Math.max(
              0,
              (scrolled - offsets[i]) / (offsets[i + 1] - offsets[i])
            );
            progress = (i + local) / last;
            break;
          }
        }
      }
      setSceneTarget(progress);
      const next = Math.round(progress * last);
      setStage((prev) => (prev === next ? prev : next));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [isDesktop, mobileLive]);

  useEffect(() => {
    if (!live) setSceneReady(false);
  }, [live]);

  // Masaüstü ve mobil sahneler ayrı Canvas; kırılım değişince hazır olma durumu sıfırlanır.
  useEffect(() => {
    setSceneReady(false);
  }, [isDesktop]);

  const handleFail = useCallback(() => setQuality("static"), [setQuality]);
  const handleDecline = useCallback(() => {
    if (!qualityForced()) setQuality((q) => (q === "full" ? "light" : q));
  }, [setQuality]);
  const handleReady = useCallback(() => setSceneReady(true), []);

  const toggleSimple = () => {
    if (simple) {
      storeSimpleView(false);
      const next: Quality = detectQuality();
      setQuality(next);
    } else {
      storeSimpleView(true);
      setQuality("static");
    }
  };

  const darkStage = stage === 0 || Boolean(stages[stage - 1]?.dark);

  return (
    <div ref={wrapperRef} className="relative">
      {/* Açılış: koyu yüzey + marka X şerit görseli */}
      <section
        ref={(el) => {
          blockRefs.current[0] = el;
        }}
        className="bg-lx-ink bg-[url('/images/arka-plan/x-serit-koyu.webp')] bg-cover bg-[position:60%_center] text-white lg:h-screen lg:min-h-[640px]"
        data-stage-bg
      >
        <div className="container mx-auto flex h-full flex-col px-4 pb-14 pt-28 md:px-6 lg:justify-center lg:pb-24 lg:pt-20">
          <div className="relative z-20 lg:w-[40%]">
            {/* H1 aranabilir konu başlığıdır; slogan görsel başlık olarak kalır. */}
            <div>
              <h1 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-lx-muted-dark">
                {hero.heading}
              </h1>
              <span aria-hidden="true" className="mt-4 block h-[3px] w-10 bg-lx-red" />
            </div>
            <p className="mt-7 text-balance font-display text-[clamp(44px,5vw,76px)] font-bold leading-[1.04] tracking-[-0.02em] text-[#F2F2F2]">
              {hero.titleLines.map((line) => {
                const [before, after] = line.split(hero.accent);
                return (
                  <span key={line} className="block">
                    {after === undefined ? (
                      line
                    ) : (
                      <>
                        {before}
                        <span className="text-lx-red">{hero.accent}</span>
                        {after}
                      </>
                    )}
                  </span>
                );
              })}
            </p>
            <p className="mt-7 max-w-[30rem] text-pretty text-[18px] leading-[1.6] text-lx-muted-dark lg:text-[19px]">
              {hero.text}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center lg:flex-col lg:items-start xl:flex-row xl:items-center">
              <Link href={hero.primary.href} className={buttonClass.primary}>
                {hero.primary.label}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={hero.secondary.href}
                className={buttonClass.outlineLight}
              >
                {hero.secondary.label}
              </a>
            </div>
          </div>

          {/* Mobil sade görünüm: statik maket metnin altında. 3D açıkken maket
              aşağıdaki sabit sahne alanında gösterilir. */}
          {simple && (
            <div className="mt-12 lg:hidden">
              <div className="relative -mx-4 h-[300px] sm:h-[380px] md:-mx-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={posters[0]}
                  alt={posterAlt[0]}
                  className="absolute inset-0 h-full w-full object-contain"
                />
              </div>
              <div className="mt-6">
                <PhaseRail
                  stage={0}
                  dark
                  simple={simple}
                  onToggleSimple={simpleViewStored() ? toggleSimple : undefined}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Süreç anlatısı. Mobilde 3D açıkken maket üstte sabit kalır, metinler altından akar. */}
      <div data-mobile-scene-on={simple ? undefined : ""}>
        {!simple && (
          <div
            ref={mobileSceneRef}
            className={`sticky top-16 z-30 border-b transition-colors [transition-duration:450ms] md:top-20 lg:hidden ${
              darkStage
                ? "border-lx-line-dark bg-lx-ink"
                : "border-lx-line bg-lx-paper"
            }`}
            data-mobile-scene
          >
            <div className="relative h-[var(--mobile-scene-h)]">
              {(!mobileLive || !sceneReady) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={posters[0]}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-contain px-2 pb-9 pt-2"
                />
              )}
              {mobileLive && (
                <div
                  className={`absolute inset-x-0 bottom-9 top-0 transition-opacity duration-700 ${sceneReady ? "opacity-100" : "opacity-0"}`}
                  aria-hidden="true"
                >
                  <SceneBoundary onError={handleFail}>
                    <ExhibitionScene
                      quality="light"
                      onReady={handleReady}
                      onFail={handleFail}
                    />
                  </SceneBoundary>
                </div>
              )}
              <div className="absolute inset-x-4 bottom-2.5 md:inset-x-6">
                <PhaseRail
                  compact
                  stage={stage}
                  dark={darkStage}
                  simple={simple}
                />
              </div>
              <button
                type="button"
                onClick={toggleSimple}
                className={`absolute right-4 top-2 py-1 text-[12px] underline decoration-1 underline-offset-4 md:right-6 ${focusRing} ${
                  darkStage ? "text-lx-muted-dark" : "text-lx-grey1"
                }`}
              >
                Sade görünüm
              </button>
            </div>
          </div>
        )}
        {stages.map((s, i) => {
          const index = i + 1;
          return (
            <section
              key={s.id}
              id={s.id}
              ref={(el) => {
                blockRefs.current[index] = el;
              }}
              aria-labelledby={`${s.id}-baslik`}
              data-stage-section
              className={`${s.dark ? "bg-lx-ink text-white" : "bg-lx-paper text-lx-ink"} lg:flex lg:min-h-screen lg:items-center`}
              data-stage-bg
            >
              <div className="container mx-auto px-4 py-20 md:px-6 lg:py-28">
                {simple && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={posters[index]}
                    alt={posterAlt[index]}
                    loading="lazy"
                    className="mb-10 aspect-[5/4] w-full object-contain sm:aspect-[16/10] lg:hidden"
                  />
                )}
                <div className="relative z-20 lg:w-[40%]">
                  <Kicker dark={s.dark} number={s.number}>
                    {s.phase} · {s.name}
                  </Kicker>
                  <h2
                    id={`${s.id}-baslik`}
                    className={`mt-6 text-balance font-display text-[clamp(32px,3.4vw,50px)] font-bold leading-[1.08] tracking-[-0.02em] ${
                      s.dark ? "text-[#F2F2F2]" : "text-lx-ink"
                    }`}
                  >
                    {s.title}
                  </h2>
                  <p
                    className={`mt-5 max-w-[34rem] text-pretty text-[18px] leading-[1.6] ${s.dark ? "text-lx-muted-dark" : "text-lx-grey1"}`}
                  >
                    {s.text}
                  </p>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Masaüstü: tek Canvas, metin bölümleri aktıkça sabit kalan sahne katmanı.
          DOM sonunda durur; sekme sırası önce içerikten geçer. */}
      <div className="pointer-events-none absolute inset-0 z-10 hidden lg:block">
        <div className="sticky top-0 h-screen" data-scene-layer>
          <div
            className="scene-region absolute bottom-24 right-0 top-20 w-[58%]"
            aria-hidden="true"
            data-scene-region
          >
            {simple
              ? posters.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-contain transition-opacity [transition-duration:450ms] ${stage === i ? "opacity-100" : "opacity-0"}`}
                  />
                ))
              : !sceneReady && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={posters[0]}
                    alt=""
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                )}
          </div>
          {desktopLive && quality && quality !== "static" && (
            <div
              className={`scene-region absolute bottom-24 right-0 top-20 w-[58%] transition-opacity duration-700 ${sceneReady ? "opacity-100" : "opacity-0"}`}
              aria-hidden="true"
            >
              <SceneBoundary onError={handleFail}>
                <ExhibitionScene
                  quality={quality}
                  onReady={handleReady}
                  onDecline={handleDecline}
                  onFail={handleFail}
                />
              </SceneBoundary>
            </div>
          )}
          <div
            className="pointer-events-auto absolute bottom-8 left-[44%] right-32"
            data-capture-hide
          >
            <PhaseRail
              stage={stage}
              dark={darkStage}
              simple={simple}
              onToggleSimple={
                live || (simple && simpleViewStored())
                  ? toggleSimple
                  : undefined
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
