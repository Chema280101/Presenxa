"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const STATEMENT_WORDS =
  "Presenxa reemplaza el reloj checador tradicional por control real: entrada en dos segundos con QR rotativo, NFC o foto antifraude, reglas para turnos partidos o nocturnos y cierre de planilla en un clic.".split(
    " "
  );

const SURFACES = [
  {
    id: "admin" as const,
    tab: "Panel Administrativo",
    meta: "Supervisión y Nómina",
    framePath: "PRESENXA // COMMAND CENTER",
    liveLabel: "EN VIVO · MULTI-SEDE",
    kicker: "01 / Torre de Control",
    title: "Supervisión en vivo, turnos complejos y planilla lista en un clic.",
    desc: "Visualiza quién ya marcó por sede y departamento, controla jornadas partidas o nocturnas, aprueba vacaciones y descarga reportes exactos para nómina en Excel.",
    href: "/login",
    cta: "Entrar al Panel",
    specs: [
      { k: "Cierre mensual", v: "Planilla en Excel lista para nómina" },
      { k: "Horarios reales", v: "Turnos partidos, nocturnos y feriados" },
      { k: "Seguridad", v: "Permisos por rol y auditoría completa" },
      { k: "Credenciales", v: "Fotochecks con QR listos para imprimir" },
    ],
  },
  {
    id: "kiosk" as const,
    tab: "Terminal Kiosco",
    meta: "Tablet de Recepción",
    framePath: "PRESENXA // TERMINAL 01",
    liveLabel: "OFFLINE-FIRST · 0.2s",
    kicker: "02 / Punto de Marcación",
    title: "Tablet de entrada que nunca se detiene, aunque caiga el internet.",
    desc: "Escaneo en dos segundos con QR rotativo o tarjeta NFC. Si alguien olvida su credencial, marca con DNI y la tablet captura una foto automática antifraude.",
    href: "/kiosk",
    cta: "Abrir Modo Kiosco",
    specs: [
      { k: "Marcación veloz", v: "QR dinámico, tarjeta NFC o DNI" },
      { k: "Antifraude", v: "Foto automática en marcación asistida" },
      { k: "Sin interrupciones", v: "Guarda y sincroniza al volver la red" },
      { k: "Multi-sede", v: "Detecta marcaciones fuera de sede" },
    ],
  },
  {
    id: "app" as const,
    tab: "App del Colaborador",
    meta: "Móvil y Autogestión",
    framePath: "PRESENXA // CREDENCIAL MÓVIL",
    liveLabel: "QR ROTATIVO · 30s",
    kicker: "03 / Equipo Conectado",
    title: "Credencial QR rotativa, historial de jornada y solicitudes desde el móvil.",
    desc: "Cada colaborador lleva su QR dinámico en el celular, revisa sus tardanzas y horas trabajadas, solicita vacaciones o descansos médicos y recibe recordatorios.",
    href: "/app",
    cta: "Ir a App Colaborador",
    specs: [
      { k: "Antipréstamo", v: "QR rotativo que invalida capturas" },
      { k: "Autogestión", v: "Vacaciones, permisos y certificados" },
      { k: "Transparencia", v: "Resumen diario y métricas del mes" },
      { k: "Alertas", v: "Recordatorios de entrada y salida" },
    ],
  },
];

function FrameViewfinderCorners() {
  return (
    <span className="px-frame-corners" aria-hidden="true">
      <span className="px-fc px-fc--tl" />
      <span className="px-fc px-fc--tr" />
      <span className="px-fc px-fc--bl" />
      <span className="px-fc px-fc--br" />
    </span>
  );
}

function SurfaceMockup({
  surfaceId,
  framePath,
  liveLabel,
}: {
  surfaceId: "admin" | "kiosk" | "app";
  framePath: string;
  liveLabel: string;
}) {
  if (surfaceId === "admin") {
    return (
      <div className="px-mockup-frame" aria-label="Vista real del Panel Administrativo">
        <FrameViewfinderCorners />
        <div className="px-mockup-topbar">
          <div className="px-mockup-id">
            <span className="px-mockup-reticle" aria-hidden="true" />
            <strong className="px-mockup-path">{framePath}</strong>
          </div>
          <span className="px-mockup-live">
            <span className="px-mockup-live-dot" />
            {liveLabel}
          </span>
        </div>

        <div className="px-real-screen-wrap">
          <img
            className="px-real-screen-img"
            src="/landing/screen-admin.png?v=2"
            alt="Captura real del Panel Administrativo de Presenxa"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    );
  }

  if (surfaceId === "kiosk") {
    return (
      <div className="px-mockup-frame" aria-label="Vista real de Terminal Kiosco">
        <FrameViewfinderCorners />
        <div className="px-mockup-topbar">
          <div className="px-mockup-id">
            <span className="px-mockup-reticle" aria-hidden="true" />
            <strong className="px-mockup-path">{framePath}</strong>
          </div>
          <span className="px-mockup-live">
            <span className="px-mockup-live-dot" />
            {liveLabel}
          </span>
        </div>

        <div className="px-real-screen-wrap">
          <img
            className="px-real-screen-img"
            src="/landing/screen-kiosk.png"
            alt="Captura real del Terminal Kiosco de Presenxa"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="px-mockup-frame" aria-label="Vista real de App del Colaborador">
      <FrameViewfinderCorners />
      <div className="px-mockup-topbar">
        <div className="px-mockup-id">
          <span className="px-mockup-reticle" aria-hidden="true" />
          <strong className="px-mockup-path">{framePath}</strong>
        </div>
        <span className="px-mockup-live">
          <span className="px-mockup-live-dot" />
          {liveLabel}
        </span>
      </div>

      <div className="px-real-phone-stage">
        <div className="px-real-phone-bezel">
          <img
            className="px-real-phone-img"
            src="/landing/screen-app.png?v=2"
            alt="Captura real de la App del Colaborador de Presenxa"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </div>
  );
}

export default function LandingClient() {
  const [litCount, setLitCount] = useState(0);
  const [activeSurface, setActiveSurface] = useState(0);
  const statementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setLitCount(STATEMENT_WORDS.length);
      return;
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const el = statementRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end + rect.height * 0.3);
      const progress = Math.max(0, Math.min(1, raw));
      setLitCount(Math.round(progress * STATEMENT_WORDS.length));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = SURFACES[activeSurface];

  return (
    <div>
      {/* HERO: EXPANDING PILL PORTAL ON WARM PAPER */}
      <section className="px-pill-hero" id="top">
        <svg
          className="px-paper-lines"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Architectural viewfinder alignment axes inspired by Presenxa isotipo */}
          <line x1="720" y1="0" x2="720" y2="900" stroke="rgba(20,20,19,0.045)" strokeWidth="1" strokeDasharray="4 8" />
          <line x1="0" y1="450" x2="1440" y2="450" stroke="rgba(20,20,19,0.045)" strokeWidth="1" strokeDasharray="4 8" />
          {/* Outer optical corner brackets */}
          <path d="M96 150 V96 H150" stroke="rgba(20,20,19,0.11)" strokeWidth="1.5" />
          <path d="M1290 96 H1344 V150" stroke="rgba(20,20,19,0.11)" strokeWidth="1.5" />
          <path d="M96 750 V804 H150" stroke="rgba(20,20,19,0.11)" strokeWidth="1.5" />
          <path d="M1290 804 H1344 V750" stroke="rgba(20,20,19,0.11)" strokeWidth="1.5" />
          {/* Inner scan perimeter */}
          <rect x="260" y="185" width="920" height="530" rx="265" stroke="rgba(0,166,80,0.08)" strokeWidth="1" />
        </svg>

        <header className="px-topbar">
          <Link href="#top" className="px-brand-mark" aria-label="Presenxa">
            <svg viewBox="0 0 2000 2000" fill="none" aria-hidden="true">
              <path
                fill="#141413"
                d="M1436.48,1517.06c-76.94,70.48-177.28,118.62-284.09,118.63l-311.01.03c-104.55.01-202.65-50.56-279.15-116.85l142.14-141.86c46.4,52.14,102.69,92.89,173.62,93.24l215.25,1.06c81.45.4,147.41-30.92,200.31-95.69l142.92,141.44Z"
              />
              <path
                fill="#141413"
                d="M1101.01,530.6h-215.06c-72.35.02-129.49,33.74-178.48,91.35l-143.12-145.9c85.51-69.72,182.16-111.39,289.67-111.49l279.03-.27c111.46-.11,212.98,38.9,302.17,112.19l-144.88,144.04c-53.98-61.08-113.84-89.92-189.32-89.92Z"
              />
              <path
                fill="#141413"
                d="M612.01,1281.16l-142.58,143.33c-59.36-76.24-107.1-158.46-109.85-254.65-3.37-118.06-4.19-233.4.78-351.02,4-94.62,50.17-175.78,108.61-248.22l146.64,143.32c-55.58,45.55-90.78,97.95-90.84,168.9l-.2,247.32c8.57,60.64,35.33,103.41,87.44,151.01Z"
              />
              <path
                fill="#141413"
                d="M1385.84,1285.76c44.08-48.59,86.96-92.31,89.42-156.39,3.15-82.23,2.57-164.06,1.28-246.88-1.07-68.89-38.21-122.43-91.08-169.98l142.89-142.31c59.79,73.72,108.94,159.71,112.02,258.33,3.56,113.95,3.97,225.38-.23,339.32-3.61,97.77-52.65,184.6-111.34,256.96l-142.95-139.06Z"
              />
              <circle fill="#00a650" cx="999.79" cy="997.55" r="135" />
            </svg>
            <span>Presenxa</span>
          </Link>

          <nav className="px-text-nav" aria-label="Navegación principal">
            <a href="#arquitectura">Arquitectura</a>
            <a href="#superficies">Superficies</a>
            <Link href="/kiosk">Modo Kiosco</Link>
            <Link href="/app">App Móvil</Link>
          </nav>

          <div className="px-top-actions">
            <Link href="/kiosk" className="px-top-link">
              Kiosco
            </Link>
            <Link href="/login" className="px-mini-pill">
              Entrar al Panel ↗
            </Link>
          </div>
        </header>

        <div className="px-stage-center">
          <h1 className="px-word-lockup" aria-label="Presenxa">
            <span className="px-word-half">PRE</span>
            <span className="px-pill-portal" aria-hidden="true">
              <img
                className="px-pill-image"
                src="/landing/hero-pill.jpg"
                alt=""
                loading="eager"
                decoding="async"
              />
              <span className="px-pill-reticle">
                <span className="px-pr px-pr--tl" />
                <span className="px-pr px-pr--tr" />
                <span className="px-pr px-pr--bl" />
                <span className="px-pr px-pr--br" />
              </span>
              <span className="px-pill-chip">
                <span className="px-pill-dot" />
                QR DINÁMICO · 0.2s
              </span>
              <span className="px-pill-hairline" />
            </span>
            <span className="px-word-half">SENXA</span>
          </h1>
        </div>

        <footer className="px-bottombar">
          <div className="px-bottom-copy-wrap">
            <span className="px-telemetry-kicker">
              <span className="px-pill-dot" />
              OFFLINE-FIRST · SHA-256 · MULTI-SEDE
            </span>
            <p className="px-drop-copy">
              Control de asistencia en tiempo real para hoteles, sedes corporativas
              y equipos en turno. Marca con QR rotativo, NFC o DNI con foto
              antifraude, incluso si cae el internet.
            </p>
          </div>

          <div className="px-bottom-rule" aria-hidden="true" />

          <div className="px-bottom-actions">
            <a href="#superficies" className="px-cta-emerald">
              Ver el sistema ↓
            </a>
            <Link href="/login" className="px-cta-outline">
              Entrar al Panel ↗
            </Link>
          </div>
        </footer>
      </section>

      {/* SECTION 2: DARK EDITORIAL MANIFESTO & INDEX ROWS */}
      <section className="px-dark-band" id="arquitectura" ref={statementRef}>
        <div className="px-editorial-container">
          <div className="px-statement-grid">
            <span className="px-meta-label">00 / Manifiesto</span>
            <p className="px-statement-text" aria-label={STATEMENT_WORDS.join(" ")}>
              {STATEMENT_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className={`px-statement-word ${idx < litCount ? "is-lit" : ""}`}
                >
                  {word}
                  {idx < STATEMENT_WORDS.length - 1 ? " " : ""}
                </span>
              ))}
            </p>
          </div>

          <div className="px-rows-wrap">
            <article className="px-editorial-row">
              <span className="px-row-index">01 / Entrada en 2s</span>
              <div>
                <h2 className="px-row-title">QR Rotativo, NFC o DNI con Foto Antifraude</h2>
                <p className="px-row-body">
                  El colaborador muestra su QR dinámico desde la app, acerca su
                  tarjeta NFC o digita su DNI. En marcación asistida la tablet
                  toma una foto automática, incluso sin conexión a internet.
                </p>
              </div>
              <span className="px-row-spec">Funciona sin Wi‑Fi</span>
            </article>

            <article className="px-editorial-row">
              <span className="px-row-index">02 / Reglas reales</span>
              <div>
                <h2 className="px-row-title">Turnos Partidos, Nocturnos y Vacaciones</h2>
                <p className="px-row-body">
                  Configura jornadas dobles, turnos que cruzan medianoche,
                  feriados por sede y tolerancias. Calcula horas extra
                  automáticamente y gestiona vacaciones o descansos médicos.
                </p>
              </div>
              <span className="px-row-spec">Cero cálculo manual</span>
            </article>

            <article className="px-editorial-row">
              <span className="px-row-index">03 / Cierre y nómina</span>
              <div>
                <h2 className="px-row-title">Planilla en Excel, Fotochecks y Auditoría</h2>
                <p className="px-row-body">
                  Cierra el mes con reportes listos para nómina en Excel,
                  imprime credenciales con QR en PDF, audita cada cambio por rol
                  y conecta Presenxa con otros sistemas mediante webhooks.
                </p>
              </div>
              <span className="px-row-spec">Listo para RR.HH.</span>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE SURFACES SWITCHER */}
      <section className="px-surfaces-band" id="superficies">
        <div className="px-editorial-container px-surfaces-grid">
          <div>
            <span className="px-meta-label" style={{ color: "var(--ink-soft)" }}>
              Ecosistema Presenxa
            </span>
            <h2 className="px-surfaces-h2">
              Tres superficies. Una sola verdad operativa.
            </h2>

            <div className="px-surface-tabs" role="tablist" aria-label="Superficies">
              {SURFACES.map((surface, idx) => (
                <button
                  key={surface.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSurface === idx}
                  className={`px-surface-tab ${activeSurface === idx ? "is-active" : ""}`}
                  onClick={() => setActiveSurface(idx)}
                >
                  <span className="px-surface-tab-title">{surface.tab}</span>
                  <span className="px-surface-tab-meta">{surface.meta}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="px-surface-stage" role="tabpanel">
            <span className="px-stage-kicker">{current.kicker}</span>
            <h3 className="px-stage-title">{current.title}</h3>
            <p className="px-stage-desc">{current.desc}</p>

            <SurfaceMockup
              surfaceId={current.id}
              framePath={current.framePath}
              liveLabel={current.liveLabel}
            />

            <div className="px-stage-specs">
              {current.specs.map((spec) => (
                <div key={spec.k}>
                  <div className="px-spec-k">{spec.k}</div>
                  <div className="px-spec-v">{spec.v}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "28px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link href={current.href} className="px-cta-dark">
                {current.cta} ↗
              </Link>
              <Link href="/login" className="px-cta-outline">
                Acceso a Clientes
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING BAND */}
      <section className="px-closing-band">
        <div className="px-closing-inner">
          <div>
            <span className="px-meta-label">Empieza a operar</span>
            <h2 className="px-closing-h2">
              Controla tu operación diaria sin relojes checadores ni planillas manuales.
            </h2>
          </div>
          <div className="px-closing-actions">
            <Link href="/login" className="px-cta-light">
              Entrar al Panel Admin ↗
            </Link>
            <Link href="/kiosk" className="px-cta-dark-outline">
              Abrir Terminal Kiosco
            </Link>
          </div>
        </div>
      </section>

      <footer className="px-editorial-footer">
        <div className="px-footer-row">
          <span>© {new Date().getFullYear()} Presenxa — Control de Asistencia Inteligente</span>
          <div className="px-footer-nav">
            <Link href="/login">Panel Admin</Link>
            <Link href="/kiosk">Modo Kiosco</Link>
            <Link href="/app">App Móvil</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
