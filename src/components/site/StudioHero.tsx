import { lazy, Suspense, useEffect, useRef, useState } from "react";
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
  const [motion, setMotion] = useState(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setMotion(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  function open(mode: "demo" | "film") {
    setMode(mode);
    dialog.current?.showModal();
  }
  return (
    <section id="top" className={s.hero} aria-labelledby="config-title">
      <div className={s.layout}>
        <div className={s.copy}>
          <h1 id="config-title">
            Konfigurátory <em>na mieru.</em>
          </h1>
          <p>
            Ukážte zákazníkom svoj produkt v 3D. Vyberú si rozmery, farbu aj doplnky a vám príde
            dopyt s ich zostavou.
          </p>
          <button type="button" className="mc-btn mc-btn--on-dark" onClick={() => open("demo")}>
            Vyskúšať konfigurátor <ArrowUpRight size={19} />
          </button>
        </div>
        <figure className={s.figure}>
          <button
            className={s.frame}
            type="button"
            onClick={() => open("film")}
            aria-label="Prehrať 12-sekundovú ukážku pergoly Koverta"
          >
            <img
              src={poster}
              width="960"
              height="720"
              alt="Bioklimatická pergola Koverta s otočnými strešnými lamelami"
              fetchPriority="high"
            />
            {motion && (
              <video
                className={s.preview}
                muted
                autoPlay
                playsInline
                preload="none"
                aria-hidden="true"
                src={sitePath("/work/solutions/pergola-zip-preview.mp4")}
              />
            )}
            <span>
              <Play size={15} fill="currentColor" /> Play reel · 0:12
            </span>
          </button>
          <figcaption>
            <strong>Koverta</strong> Bioklimatická pergola
          </figcaption>
        </figure>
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
