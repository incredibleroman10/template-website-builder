import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { formatNaira } from "@/data/properties";

export type ShowcaseSlide = {
  kind: "image" | "video";
  src: string;
  poster?: string;
  kicker: string;
  title: string;
  text: string;
  propertyId?: string;
  price?: number;
  /** Hide the text overlay when the clip already carries its own titles. */
  caption?: boolean;
  /** How long the slide holds, in ms. Video slides fall back to this if the clip never ends. */
  duration?: number;
};

const FALLBACK = 6500;

export function Showcase({ slides, label = "Featured homes" }: { slides: ShowcaseSlide[]; label?: string }) {
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [muted, setMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const go = useCallback((n: number) => setIndex(((n % count) + count) % count), [count]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const paused = !playing || hovered || reduced;

  // The active clip plays only while its slide is on screen and the show is running.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (paused) v.pause();
    else void v.play().catch(() => {});
  }, [paused, index]);

  // Browsers only let a clip play with sound after a click, so it starts muted.
  useEffect(() => {
    const v = videoRef.current;
    if (v) v.muted = muted;
  }, [muted, index]);

  useEffect(() => {
    if (paused || count < 2) return;
    const t = setTimeout(() => go(index + 1), slides[index]?.duration ?? FALLBACK);
    return () => clearTimeout(t);
  }, [paused, index, slides, go, count]);

  if (count === 0) return null;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-xl border border-border bg-card outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="relative h-[380px] sm:h-[460px] lg:h-[540px]">
        {slides.map((s, i) => (
          <div
            key={i}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${i === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {s.kind === "video" ? (
              <video
                ref={i === index ? videoRef : undefined}
                src={s.src}
                poster={s.poster}
                muted
                playsInline
                preload={i === 0 ? "auto" : "metadata"}
                onEnded={() => go(index + 1)}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={s.src}
                alt={s.title}
                width={1600}
                height={900}
                loading={i === 0 ? "eager" : "lazy"}
                className="h-full w-full object-cover"
              />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 space-y-3 p-6 sm:p-10">
              {s.caption !== false && (
                <>
                  <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">{s.kicker}</p>
                  <h3 className="max-w-2xl text-3xl leading-tight sm:text-5xl">{s.title}</h3>
                  <p className="max-w-xl text-sm text-muted-foreground sm:text-base">{s.text}</p>
                </>
              )}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                {s.propertyId ? (
                  <Link
                    to="/properties/$id"
                    params={{ id: s.propertyId }}
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    View this home
                  </Link>
                ) : (
                  <Link
                    to="/properties"
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    Browse all homes
                  </Link>
                )}
                {s.price != null && <span className="text-lg font-bold text-primary">{formatNaira(s.price)}</span>}
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => go(index - 1)}
          className="absolute top-1/2 left-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition hover:bg-background sm:left-5"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => go(index + 1)}
          className="absolute top-1/2 right-3 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition hover:bg-background sm:right-5"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute top-4 right-4 flex items-center gap-2">
          <button
            type="button"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying((p) => !p)}
            className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition hover:bg-background"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
          {slides[index]?.kind === "video" && (
            <button
              type="button"
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              onClick={() => setMuted((m) => !m)}
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition hover:bg-background"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
          )}
        </div>

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              onClick={() => go(i)}
              className={`h-2 rounded-full transition-all ${i === index ? "w-8 bg-primary" : "w-2 bg-foreground/30 hover:bg-foreground/60"}`}
            />
          ))}
        </div>
      </div>

      <div className="h-1 w-full bg-border/60">
        <div
          key={index}
          className="h-full origin-left bg-primary"
          style={{
            animation: `showcase-bar ${slides[index]?.duration ?? FALLBACK}ms linear forwards`,
            animationPlayState: paused ? "paused" : "running",
          }}
        />
      </div>
    </div>
  );
}
