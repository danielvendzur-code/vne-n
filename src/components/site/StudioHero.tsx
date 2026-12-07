import { lazy, Suspense, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";
import { sitePath } from "./redesign/utils";
import s from "./ConfiguratorHero.module.css";

const Demo = lazy(() =>
  import("./redesign/PergolaDemo").then(({ PergolaDemo }) => ({ default: PergolaDemo })),
);

export function StudioHero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<"demo" | "film" | null>(null);
  const poster = sitePath("/work/solutions/pergola-fixed-camera-poster.webp");
  function open(mode: "demo" | "film") {
    setMode(mode);
    dialog.current?.showModal();
  }
  return (
    <section id="top" className={s.hero} aria-labelledby="config-title">
      <div className={s.layout}>
        <div className={s.copy}>
          <h1 id="config-title">
            Konfigurátory <br />
            na mieru.
          </h1>
          <p>
            Váš zákazník si vyskladá produkt v 3D. Vám príde dopyt s presnými rozmermi a výbavou.
          </p>
          <button type="button" className="mc-btn" onClick={() => open("demo")}>
            Vyskúšať konfigurátor <ArrowUpRight size={19} />
          </button>
        </div>
        <button
          type="button"
          className={s.product}
          onClick={() => open("demo")}
          aria-label="Otvoriť konfigurátor pergoly Koverta"
        >
          <picture>
            <source
              media="(prefers-reduced-motion: no-preference)"
              srcSet={sitePath("/work/solutions/pergola-studio-motion.webp")}
            />
            <img
              src={sitePath("/work/solutions/pergola-studio.webp")}
              alt="Bioklimatická pergola Koverta s lamelovou strechou a bočnou roletou"
              width="703"
              height="485"
              fetchPriority="high"
            />
          </picture>
        </button>
        <div className={s.credits}>
          <button className={s.play} type="button" onClick={() => open("film")}>
            <span>
              <Play size={15} fill="currentColor" />
            </span>
            Play reel · 0:12
          </button>
          <a href={sitePath("/3d-konfigurator")}>
            Koverta / Bioklimatická pergola <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
      <dialog
        ref={dialog}
        className={s.dialog}
        onClose={() => setMode(null)}
        aria-label={mode === "film" ? "Video pergoly Koverta" : "Vyskúšajte pergolu Koverta"}
      >
        <div className={s.bar}>
          <strong>Pergola Koverta</strong>
          <button aria-label="Zavrieť ukážku" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        {mode === "film" && (
          <video
            controls
            autoPlay
            playsInline
            poster={poster}
            src={sitePath("/work/solutions/pergola-film.mp4")}
          />
        )}
        {mode === "demo" && (
          <Suspense fallback={<p>Načítavam konfigurátor…</p>}>
            <Demo compact />
          </Suspense>
        )}
        <a
          className={s.external}
          href="https://koverta.sk/pages/konfigurator"
          target="_blank"
          rel="noreferrer"
        >
          Celý konfigurátor na Koverta.sk ↗
        </a>
      </dialog>
    </section>
  );
}
