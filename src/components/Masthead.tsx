import { useCountUp, useScramble } from "../hooks/useReveal";

const TICKER = [
  "SIRGAS 2000 · EPSG:4674",
  "-23.55052°, -46.63331°",
  "NDVI 0.82",
  "buffer 500 m · APP hídrica",
  "Sentinel-2 L2A · 10 m",
  "kernel density 1.200 m",
  "gpt-image-1 · 1024×768",
  "PyQGIS auditável",
  "Ollama · offline",
  "UTM 23S · EPSG:31983",
];

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const v = useCountUp(value);
  return (
    <div className="border-l-2 border-lime/40 pl-4">
      <p className="font-display text-2xl font-700 text-paper sm:text-3xl">
        {v}
        <span className="text-lime">{suffix}</span>
      </p>
      <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-fog/70">{label}</p>
    </div>
  );
}

export default function Masthead() {
  const title = useScramble("GeoMind");
  return (
    <header className="relative z-10">
      {/* barra de navegação */}
      <nav className="sticky top-0 z-50 border-b border-paper/10 bg-ink/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <a href="#topo" className="group flex items-center gap-2.5">
            <svg viewBox="0 0 32 32" className="h-8 w-8 transition-transform duration-300 group-hover:rotate-12" aria-hidden>
              <rect width="32" height="32" rx="7" fill="#123528" />
              <circle cx="16" cy="14" r="7" fill="none" stroke="#9bc53d" strokeWidth="2.4" />
              <path d="M16 21v6" stroke="#f5a623" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="16" cy="14" r="2.2" fill="#9bc53d" />
            </svg>
            <span className="font-display text-sm font-700 tracking-wide text-paper">
              GeoMind<span className="text-lime">.qgis</span>
            </span>
          </a>
          <div className="hidden items-center gap-6 text-[13px] font-500 text-fog md:flex">
            <a href="#simulador" className="transition-colors hover:text-lime">Simulador</a>
            <a href="#recursos" className="transition-colors hover:text-lime">Recursos</a>
            <a href="#modelos" className="transition-colors hover:text-lime">Modelos</a>
            <a href="#galeria" className="transition-colors hover:text-lime">Galeria</a>
            <a href="#instalacao" className="transition-colors hover:text-lime">Instalação</a>
            <a href="#faq" className="transition-colors hover:text-lime">FAQ</a>
          </div>
          <a
            href="#instalacao"
            className="group inline-flex items-center gap-2 border border-lime/60 bg-lime/10 px-3.5 py-2 text-[13px] font-600 text-lime transition-all hover:bg-lime hover:text-ink sm:px-4"
          >
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M8 2v8m0 0 3-3M8 10 5 7M3 13h10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Baixar v0.9.2
          </a>
        </div>
      </nav>

      {/* abertura: leitura de campo, não hero genérico */}
      <div id="topo" className="relative mx-auto max-w-7xl px-4 pt-14 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div data-reveal>
            <p className="mb-5 inline-flex items-center gap-2 border border-paper/15 bg-pine/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.22em] text-lime">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-dot absolute inline-flex h-full w-full rounded-full bg-lime" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Plugin open-source · QGIS 3.28+
            </p>
            <h1 className="font-display text-[13vw] font-800 leading-[0.95] tracking-tight text-paper sm:text-7xl lg:text-[5.6rem]">
              {title || "GeoMind"}
              <span className="animate-blink text-lime">_</span>
            </h1>
            <p className="mt-4 font-mono text-xs text-hydro sm:text-sm">
              // converse com o mapa — o modelo devolve PyQGIS, não promessas
            </p>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-fog sm:text-lg">
              O GeoMind conecta <strong className="font-600 text-paper">Gemini</strong> e{" "}
              <strong className="font-600 text-paper">ChatGPT</strong> direto no painel do QGIS:
              pesquise documentação, <strong className="font-600 text-paper">modifique camadas em linguagem
              natural</strong>, rode geoprocessamento auditável e{" "}
              <strong className="font-600 text-paper">gere imagens com IA</strong> sem sair do projeto.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#simulador"
                className="group inline-flex items-center gap-2 bg-lime px-5 py-3 text-sm font-700 text-ink transition-all hover:-translate-y-0.5 hover:bg-paper hover:shadow-[0_10px_30px_rgba(155,197,61,0.25)]"
              >
                Testar o simulador ao vivo
                <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M3 8h10m0 0-4-4m4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="#recursos"
                className="inline-flex items-center gap-2 border border-paper/20 px-5 py-3 text-sm font-600 text-paper transition-colors hover:border-lime/60 hover:text-lime"
              >
                Ver recursos
              </a>
            </div>
            <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
              <Stat value={3} suffix="" label="modelos de IA" />
              <Stat value={40} suffix="+" label="ferramentas nativas" />
              <Stat value={100} suffix="%" label="código PyQGIS" />
            </div>
          </div>

          {/* cartão de leitura de campo */}
          <div data-reveal style={{ "--rd": "140ms" } as React.CSSProperties} className="relative">
            <div className="animate-float-y relative border border-paper/12 bg-pine/70 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-between border-b border-paper/10 pb-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fog">Leitura de campo</p>
                <span className="font-mono text-[11px] text-lime">● REC 00:42</span>
              </div>
              <div className="grid grid-cols-2 gap-4 py-4 font-mono text-sm">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-fog/60">Latitude</p>
                  <p className="mt-1 text-xl text-paper">23°33′01″ S</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-fog/60">Longitude</p>
                  <p className="mt-1 text-xl text-paper">46°37′59″ W</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-fog/60">Datum</p>
                  <p className="mt-1 text-lime">SIRGAS 2000</p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-fog/60">Precisão</p>
                  <p className="mt-1 text-amber">± 0,8 m</p>
                </div>
              </div>
              {/* mini canvas com scanline */}
              <div className="relative overflow-hidden border border-paper/10 bg-ink">
                <svg viewBox="0 0 300 150" className="block w-full" aria-hidden>
                  <rect width="300" height="150" fill="#0d1f1a" />
                  <path d="M0,90 C40,70 80,100 130,80 S220,40 300,70 L300,150 L0,150 Z" fill="#1d4d3a" />
                  <path d="M0,110 C60,95 110,125 170,105 S250,80 300,100 L300,150 L0,150 Z" fill="#2e6b4a" />
                  <path d="M20,40 C60,55 90,35 140,50 S230,70 285,52" stroke="#4a90b5" strokeWidth="4" fill="none" strokeLinecap="round" />
                  <circle cx="215" cy="58" r="16" fill="#4a90b5" opacity="0.5" />
                  <circle cx="215" cy="58" r="3" fill="#f5a623" />
                  <path d="M215 58v-10" stroke="#f5a623" strokeWidth="2" />
                </svg>
                <div className="animate-scan absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-lime/20 to-transparent" />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {["municipios.shp", "rios.gpkg", "uso_do_solo.tif"].map((f) => (
                  <span key={f} className="border border-paper/15 bg-ink/60 px-2 py-1 font-mono text-[11px] text-fog transition-colors hover:border-lime/50 hover:text-lime">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            {/* selo */}
            <div className="absolute -right-3 -top-4 rotate-6 border border-amber/50 bg-amber px-3 py-1.5 font-display text-[10px] font-700 uppercase tracking-widest text-ink shadow-lg transition-transform duration-300 hover:rotate-0">
              Gemini + GPT
            </div>
          </div>
        </div>
      </div>

      {/* ticker cartográfico */}
      <div className="relative mt-16 overflow-hidden border-y border-paper/10 bg-pine/50 py-3">
        <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap font-mono text-xs text-fog">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className="transition-colors hover:text-lime">{t}</span>
              <svg viewBox="0 0 8 8" className="h-1.5 w-1.5 text-qgis" fill="currentColor" aria-hidden>
                <rect width="8" height="8" transform="rotate(45 4 4)" />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
