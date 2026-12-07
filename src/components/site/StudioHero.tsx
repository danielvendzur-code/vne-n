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
  const [frame, setFrame] = useState(0);
  const touched = useRef(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let timer = 0;
    const stop = () => window.clearInterval(timer);
    if (!preference.matches) {
      let next = 0;
      timer = window.setInterval(() => {
        if (preference.matches || touched.current || next === 15) return stop();
        setFrame(++next);
      }, 135);
    }
    preference.addEventListener("change", stop);
    return () => {
      stop();
      preference.removeEventListener("change", stop);
    };
  }, []);
  function open(mode: "demo" | "film") {
    setMode(mode);
    dialog.current?.showModal();
  }
  return (
    <section id="top" className={s.hero} aria-labelledby="config-title">
      <div className={s.layout}>
        <div className={s.copy}>
          <div className={s.words}>
            <h1 id="config-title">
              <span>Konfigurátory</span> <em>na mieru.</em>
            </h1>
            <p>
              Váš produkt v 3D. Zákazník si zvolí rozmery, farbu aj doplnky. Vám príde presná
              zostava na nacenenie.
            </p>
            <button type="button" className="mc-btn mc-btn--on-dark" onClick={() => open("demo")}>
              Vyskúšať konfigurátor <ArrowUpRight size={19} />
            </button>
          </div>
        </div>
        <figure className={s.figure}>
          <figcaption>
            <strong>Koverta</strong>
            <span>Bioklimatická pergola</span>
          </figcaption>
          <div
            className={s.model}
            role="img"
            aria-label="Model pergoly Koverta s nastaviteľnou bočnou roletou"
            style={{
              backgroundImage: `url("${sitePath("/work/solutions/pergola-roleta.webp")}")`,
              backgroundPosition: `${((frame % 4) * 100) / 3}% ${Math.floor(frame / 4) * 25}%`,
            }}
          />
          <div className={s.controls}>
            <label>
              Bočná roleta
              <input
                type="range"
                min="0"
                max="15"
                value={frame}
                aria-valuetext={
                  frame === 0 ? "Otvorená" : frame === 15 ? "Spustená" : "Čiastočne spustená"
                }
                onPointerDown={() => {
                  touched.current = true;
                }}
                onChange={(event) => {
                  touched.current = true;
                  setFrame(Number(event.target.value));
                }}
              />
            </label>
            <button
              type="button"
              className={s.play}
              onClick={() => open("film")}
              aria-label="Prehrať 12-sekundovú ukážku pergoly Koverta"
            >
              <Play size={15} fill="currentColor" /> Play reel · 0:12
            </button>
          </div>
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
