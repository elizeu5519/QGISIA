import { MODELS } from "../lib/aiEngine";
import { useReveal } from "../hooks/useReveal";

export default function Models() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="modelos" className="relative z-10 border-t border-paper/10 py-20 sm:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-reveal className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">03 · Modelos</p>
            <h2 className="mt-3 font-display text-3xl font-700 text-paper sm:text-5xl">
              Três cérebros, <span className="text-hydro">um painel</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-fog">
            Troque de provider com um clique no dock — as chaves ficam no keyring do sistema, nunca
            em texto claro.
          </p>
        </div>

        <div className="grid gap-3 lg:grid-cols-3">
          {MODELS.map((m, i) => (
            <article
              key={m.id}
              data-reveal
              style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
              className="group relative overflow-hidden border border-paper/12 bg-pine/60 transition-all hover:-translate-y-1"
            >
              <div className="h-1.5 w-full" style={{ background: m.cor }} />
              <div className="p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-600 text-paper">{m.nome}</h3>
                  {m.offline ? (
                    <span className="border border-lime/50 bg-lime/10 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-widest text-lime">offline</span>
                  ) : (
                    <span className="border border-paper/15 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-widest text-fog/60">API</span>
                  )}
                </div>
                <p className="mt-3 min-h-12 text-sm leading-relaxed text-fog">{m.descricao}</p>
                <dl className="mt-5 space-y-2.5 border-t border-paper/10 pt-5 font-mono text-[11.5px]">
                  <div className="flex justify-between gap-3">
                    <dt className="text-fog/50">Latência média</dt>
                    <dd className="text-paper">{m.latencia}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-fog/50">Custo</dt>
                    <dd className={m.custo === "Grátis" ? "text-lime" : "text-paper"}>{m.custo}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-fog/50">Ponto forte</dt>
                    <dd className="max-w-[55%] text-right" style={{ color: m.cor }}>{m.forca}</dd>
                  </div>
                </dl>
                <div className="mt-6 flex items-center gap-2 font-mono text-[10.5px] text-fog/50 transition-colors group-hover:text-lime">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: m.cor }} />
                  {m.id === "ollama" ? "ollama run llama3.3 — pronto em 1 comando" : "chave via Configurações → GeoMind → Providers"}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
