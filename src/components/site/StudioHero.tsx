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
            Konfigurátory <em>na mieru.</em>
          </h1>
          <p>
            Nechajte zákazníka vyskladať si váš produkt v 3D. Vám príde dopyt s rozmermi, farbou a
            vybranými doplnkami.
          </p>
          <div className={s.actions}>
            <button type="button" className="mc-btn mc-btn--on-dark" onClick={() => open("demo")}>
              Vyskúšať konfigurátor <ArrowUpRight size={19} />
            </button>
            <a href="#postup">Ako to prebieha ↓</a>
          </div>
        </div>
        <figure className={s.figure}>
          <button
            type="button"
            className={s.cover}
            onClick={() => open("demo")}
            aria-label="Otvoriť konfigurátor pergoly Koverta"
          >
            <img
              className={s.back}
              src={sitePath("/work/koverta/konfigurator-carport.webp")}
              alt=""
              width="900"
              height="510"
            />
            <img
              className={s.front}
              src={sitePath("/work/koverta/konfigurator-pergola.webp")}
              alt="Konfigurácia pergoly s bočnou roletou a sedením pod lamelovou strechou"
              width="900"
              height="600"
              fetchPriority="high"
            />
          </button>
          <figcaption>
            <strong>
              Koverta <span> / 3D konfigurátor</span>
            </strong>
            <button className={s.play} type="button" onClick={() => open("film")}>
              <Play size={14} fill="currentColor" /> Play reel · 0:12
            </button>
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
