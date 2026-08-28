import { useReveal } from "../hooks/useReveal";

function Glyph({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default function Features() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="recursos" className="relative z-10 border-t border-paper/10 bg-[#0a1813]/60 py-20 sm:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">02 · Recursos</p>
          <h2 className="mt-3 font-display text-3xl font-700 leading-tight text-paper sm:text-5xl">
            Uma IA que entende <span className="text-amber">geometria</span>, não só texto
          </h2>
          <p className="mt-4 leading-relaxed text-fog">
            O GeoMind injeta o contexto real do projeto — CRS, extensão, esquemas de atributos,
            estilos — em cada prompt. A resposta volta como operação de geoprocessamento que você
            revisa, executa e desfaz.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          {/* card grande */}
          <article data-reveal className="group relative overflow-hidden border border-paper/12 bg-pine/60 p-7 transition-colors hover:border-lime/50 md:col-span-7">
            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-qgis/10 blur-2xl transition-all duration-500 group-hover:bg-qgis/20" />
            <div className="relative">
              <span className="inline-flex border border-lime/40 bg-lime/10 p-2.5 text-lime">
                <Glyph d="M4 4h7v7H4zM9 9h7v7H9zM2 13v3a2 2 0 0 0 2 2h3M13 2h3a2 2 0 0 1 2 2v3" />
              </span>
              <h3 className="mt-5 font-display text-xl font-600 text-paper sm:text-2xl">
                Edição de camadas em linguagem natural
              </h3>
              <p className="mt-3 max-w-md leading-relaxed text-fog">
                Buffer, clip, interseção, reprojeção, junção por atributos, recálculo de campos —
                peça em português e o plugin monta o fluxo com o Processing do QGIS. Cada passo
                aparece como código e pode ser auditado antes de rodar.
              </p>
              <div className="codebox mt-6 border border-paper/10 bg-ink p-4 font-mono text-[11.5px] leading-relaxed text-fog">
                <p><span className="tok-c"># você:</span> <span className="tok-s">"recorte os talhões pela faixa de 30 m das estradas"</span></p>
                <p className="mt-1.5"><span className="tok-c"># geominde:</span> buffer(estradas, 30) → <span className="tok-f">clip</span>(talhoes, faixa) ✓</p>
                <p><span className="tok-k">processing.run</span>(<span className="tok-s">"native:clip"</span>, {"{"}INPUT: talhoes, OVERLAY: faixa{"}"})</p>
              </div>
            </div>
          </article>

          <article data-reveal style={{ "--rd": "80ms" } as React.CSSProperties} className="group border border-paper/12 bg-pine/60 p-7 transition-colors hover:border-hydro/60 md:col-span-5">
            <span className="inline-flex border border-hydro/40 bg-hydro/10 p-2.5 text-hydro">
              <Glyph d="M10 2v4M10 14v4M2 10h4M14 10h4M10 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
            </span>
            <h3 className="mt-5 font-display text-lg font-600 text-paper">Pesquisa com contexto do projeto</h3>
            <p className="mt-3 leading-relaxed text-fog">
              "Qual EPSG uso no fuso 23S?" ou "explique o join que acabei de rodar" — a IA responde
              citando a documentação oficial do QGIS e os metadados das suas camadas.
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5 font-mono text-[10px]">
              {["docs.qgis.org", "metadados ISO", "histórico de processamento"].map((t) => (
                <span key={t} className="border border-paper/15 px-2 py-1 text-fog transition-colors group-hover:border-hydro/40 group-hover:text-hydro">{t}</span>
              ))}
            </div>
          </article>

          <article data-reveal className="group border border-paper/12 bg-pine/60 p-7 transition-colors hover:border-amber/60 md:col-span-4">
            <span className="inline-flex border border-amber/40 bg-amber/10 p-2.5 text-amber">
              <Glyph d="M3 17V7l4-4v14M7 17V5l6 5v7M13 17V8l4 3v6M2 17h16" />
            </span>
            <h3 className="mt-5 font-display text-lg font-600 text-paper">Geração de imagens</h3>
            <p className="mt-3 leading-relaxed text-fog">
              Ortofoto sintética, mapa ilustrado para relatório ou thumbnail de layout — geradas por
              Gemini Imagen / gpt-image-1 e carregadas como raster no projeto.
            </p>
          </article>

          <article data-reveal style={{ "--rd": "80ms" } as React.CSSProperties} className="group border border-paper/12 bg-pine/60 p-7 transition-colors hover:border-lime/60 md:col-span-4">
            <span className="inline-flex border border-lime/40 bg-lime/10 p-2.5 text-lime">
              <Glyph d="M10 2a8 8 0 1 0 8 8M10 2v8l5.5 5.5M18 5a4 4 0 0 0-4-3" />
            </span>
            <h3 className="mt-5 font-display text-lg font-600 text-paper">Análise vetorial e raster</h3>
            <p className="mt-3 leading-relaxed text-fog">
              Estatísticas por categoria, NDVI na calculadora raster, densidade de kernel — com
              resumos que o modelo escreve direto no painel de resultados.
            </p>
          </article>

          <article data-reveal style={{ "--rd": "160ms" } as React.CSSProperties} className="group border border-paper/12 bg-pine/60 p-7 transition-colors hover:border-signal/60 md:col-span-4">
            <span className="inline-flex border border-signal/40 bg-signal/10 p-2.5 text-signal">
              <Glyph d="M10 2 3 6v6c0 4 3 6.5 7 8 4-1.5 7-4 7-8V6l-7-4zM7 10l2 2 4-4" />
            </span>
            <h3 className="mt-5 font-display text-lg font-600 text-paper">Privacidade por padrão</h3>
            <p className="mt-3 leading-relaxed text-fog">
              Modo Ollama 100% offline para dados sensíveis, geometrias enviadas só como metadados
              resumidos e nenhum shape sai da sua máquina sem permissão explícita.
            </p>
          </article>

          <article data-reveal className="group relative overflow-hidden border border-paper/12 bg-gradient-to-r from-moss/70 to-pine/60 p-7 transition-colors hover:border-lime/50 md:col-span-12">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="font-display text-xl font-600 text-paper sm:text-2xl">
                  Confirmação antes de cada mutação
                </h3>
                <p className="mt-3 leading-relaxed text-fog">
                  Comandos que alteram dados exibem um diff da operação — camadas afetadas, CRS de
                  saída, caminho do resultado — e só executam quando você aperta{" "}
                  <span className="font-mono text-lime">Executar</span>. Desfazer? É o próprio
                  histórico do QGIS.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="border border-paper/20 px-4 py-2.5 font-mono text-xs text-fog transition-colors group-hover:text-paper">Cancelar</span>
                <span className="border border-lime bg-lime px-4 py-2.5 font-mono text-xs font-600 text-ink shadow-[0_0_30px_rgba(155,197,61,0.35)] transition-transform group-hover:-translate-y-0.5">
                  ▶ Executar buffer
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
