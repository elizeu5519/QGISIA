export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-paper/10 bg-[#08130e]">
      {/* chamada final */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">Pronto para conversar com o mapa?</p>
            <h2 className="mt-3 font-display text-3xl font-700 leading-tight text-paper sm:text-4xl">
              Abra o QGIS. O resto é <span className="text-lime">pergunta</span>.
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href="#instalacao"
              className="group inline-flex items-center justify-center gap-2 bg-lime px-7 py-3.5 text-sm font-700 text-ink transition-all hover:-translate-y-0.5 hover:bg-paper hover:shadow-[0_12px_40px_rgba(155,197,61,0.3)]"
            >
              Baixar GeoMind v0.9.2
              <svg viewBox="0 0 16 16" className="h-4 w-4 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M8 2v8m0 0 3-3M8 10 5 7M3 13h10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#simulador" className="text-center font-mono text-[11px] text-fog/60 transition-colors hover:text-lime">
              ou volte ao simulador ↑
            </a>
          </div>
        </div>
      </div>

      {/* colunas */}
      <div className="border-t border-paper/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden>
                <rect width="32" height="32" rx="7" fill="#123528" />
                <circle cx="16" cy="14" r="7" fill="none" stroke="#9bc53d" strokeWidth="2.4" />
                <path d="M16 21v6" stroke="#f5a623" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="16" cy="14" r="2.2" fill="#9bc53d" />
              </svg>
              <span className="font-display text-sm font-700 text-paper">GeoMind<span className="text-lime">.qgis</span></span>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-fog/70">
              Assistente de IA open-source para QGIS. Pesquisa, edição de camadas e geração de
              imagens — Gemini, ChatGPT ou 100% local.
            </p>
            <p className="mt-4 font-mono text-[10.5px] text-fog/50">GPL-2.0 · feito com PyQGIS + café</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Projeto</p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-fog">
              {[
                ["Simulador ao vivo", "#simulador"],
                ["Recursos", "#recursos"],
                ["Comparativo de modelos", "#modelos"],
                ["Galeria de imagens", "#galeria"],
              ].map(([l, h]) => (
                <li key={h}><a href={h} className="transition-colors hover:text-lime">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Desenvolvedores</p>
            <ul className="mt-4 space-y-2.5 text-[13px] text-fog">
              {[
                ["Instalação", "#instalacao"],
                ["Arquitetura", "#arquitetura"],
                ["API de providers", "#arquitetura"],
                ["Roadmap 1.0", "#faq"],
              ].map(([l, h]) => (
                <li key={l}><a href={h} className="transition-colors hover:text-lime">{l}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-lime">Base cartográfica</p>
            <div className="mt-4 space-y-2.5 font-mono text-[11.5px] text-fog/70">
              <p>23°33′01″ S · 46°37′59″ W</p>
              <p>SIRGAS 2000 / UTM 23S</p>
              <p>EPSG:31983 · altitude 762 m</p>
              <p className="flex items-center gap-2 pt-1 text-lime">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping-dot absolute h-full w-full rounded-full bg-lime" />
                  <span className="relative h-2 w-2 rounded-full bg-lime" />
                </span>
                servidores do repositório: online
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* marca d'água */}
      <div className="relative select-none overflow-hidden">
        <p
          className="pointer-events-none whitespace-nowrap text-center font-display text-[22vw] font-800 leading-[0.75] text-transparent lg:text-[16rem]"
          style={{ WebkitTextStroke: "1px rgba(155,197,61,0.14)" }}
          aria-hidden
        >
          GEOMIND
        </p>
      </div>

      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 font-mono text-[10.5px] text-fog/50 sm:px-6">
          <p>© 2026 GeoMinde Collective — sem afiliação com a QGIS.org; marcas citadas pertencem a seus donos.</p>
          <p>
            <a href="#topo" className="transition-colors hover:text-lime">↑ voltar ao norte da folha</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
