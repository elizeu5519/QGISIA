import { useReveal } from "../hooks/useReveal";

const NODES = [
  { x: 20, y: 118, w: 150, h: 64, t1: "QGIS 3.28+", t2: "PyQGIS · Processing", cor: "#9bc53d" },
  { x: 235, y: 118, w: 170, h: 64, t1: "GeoMind (Python)", t2: "dock, providers, ctx", cor: "#f5a623" },
  { x: 470, y: 118, w: 150, h: 64, t1: "Gateway de modelos", t2: "httpx · keyring · retry", cor: "#2c7da0" },
];

const PROVIDERS = [
  { y: 22, label: "Gemini API", sub: "gemini-2.5-pro", cor: "#2c7da0" },
  { y: 122, label: "OpenAI API", sub: "gpt-5 · gpt-image-1", cor: "#f5a623" },
  { y: 222, label: "Ollama local", sub: "127.0.0.1:11434", cor: "#9bc53d" },
];

export default function Architecture() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="arquitetura" className="relative z-10 border-t border-paper/10 bg-[#0a1813]/60 py-20 sm:py-28">
      <style>{`@keyframes flowdash { to { stroke-dashoffset: -26; } } .flow { stroke-dasharray: 7 6; animation: flowdash 1.6s linear infinite; }`}</style>
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">06 · Arquitetura</p>
          <h2 className="mt-3 font-display text-3xl font-700 text-paper sm:text-5xl">
            Simples o bastante para <span className="text-hydro">auditar</span>
          </h2>
          <p className="mt-4 leading-relaxed text-fog">
            Três saltos entre o cursor e o modelo. O plugin nunca executa código gerado às cegas:
            tudo passa pelo Processing com confirmação e log completo.
          </p>
        </div>

        <div data-reveal className="border border-paper/12 bg-pine/40 p-4 sm:p-8">
          <svg viewBox="0 0 700 300" className="h-auto w-full" role="img" aria-label="Diagrama: QGIS para plugin GeoMind, para gateway de modelos, para Gemini, OpenAI e Ollama">
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 10 5 0 10z" fill="#9bc53d" />
              </marker>
            </defs>

            {/* conexões principais */}
            <path d="M170 150 H230" stroke="#9bc53d" strokeWidth="2" className="flow" markerEnd="url(#arr)" />
            <path d="M405 150 H465" stroke="#9bc53d" strokeWidth="2" className="flow" markerEnd="url(#arr)" />

            {/* ramificações */}
            <path d="M620 138 C 650 130, 650 60, 668 54" stroke="#2c7da0" strokeWidth="1.6" fill="none" className="flow" />
            <path d="M620 150 H 668" stroke="#f5a623" strokeWidth="1.6" className="flow" />
            <path d="M620 162 C 650 170, 650 240, 668 246" stroke="#9bc53d" strokeWidth="1.6" fill="none" className="flow" />

            {NODES.map((n, i) => (
              <g key={n.t1}>
                <rect x={n.x} y={n.y} width={n.w} height={n.h} fill="#0d1f1a" stroke={n.cor} strokeWidth="1.5" />
                <rect x={n.x} y={n.y} width="5" height={n.h} fill={n.cor} />
                <circle cx={n.x + 22} cy={n.y + 20} r="9" fill="none" stroke={n.cor} strokeWidth="1.4" />
                <text x={n.x + 22} y={n.y + 24} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill={n.cor}>
                  {i + 1}
                </text>
                <text x={n.x + 40} y={n.y + 27} fontFamily="Unbounded, sans-serif" fontSize="11.5" fontWeight="600" fill="#f2f5ec">
                  {n.t1}
                </text>
                <text x={n.x + 40} y={n.y + 46} fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#8fa396">
                  {n.t2}
                </text>
              </g>
            ))}

            {PROVIDERS.map((p) => (
              <g key={p.label}>
                <rect x={668} y={p.y} width={0} height={0} />
                <circle cx={678} cy={p.y + 8} r="4.5" fill={p.cor} />
                <text x={668} y={p.y + 30} fontFamily="Unbounded, sans-serif" fontSize="10" fontWeight="600" fill="#f2f5ec" textAnchor="end" transform="translate(20,0)">
                  {p.label}
                </text>
                <text x={688} y={p.y + 44} fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill="#8fa396" textAnchor="end">
                  {p.sub}
                </text>
              </g>
            ))}

            {/* legenda do fluxo */}
            <g fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#8fa396">
              <text x="20" y="216">① prompt + contexto resumido do projeto</text>
              <text x="20" y="234">② plano de passos em JSON (algs do Processing)</text>
              <text x="20" y="252">③ confirmação do usuário → execução PyQGIS</text>
              <text x="20" y="270">④ log + camada resultante no painel</text>
            </g>
            <path d="M20 192 H330" stroke="#f2f5ec" strokeOpacity="0.12" strokeWidth="1" />
          </svg>
        </div>

        <div data-reveal style={{ "--rd": "120ms" } as React.CSSProperties} className="mt-6 grid gap-3 sm:grid-cols-3">
          {[
            { t: "Zero telemetria", d: "Nenhum dado de uso sai do plugin; as geometrias viram resumos estatísticos antes do prompt." },
            { t: "Troca a quente", d: "Mude de Gemini para GPT ou Ollama no meio da conversa — o histórico de contexto é preservado." },
            { t: "Fallback gracioso", d: "Sem internet? O dock detecta e sugere o provider local automaticamente, sem travar o QGIS." },
          ].map((c) => (
            <div key={c.t} className="border border-paper/10 bg-pine/50 p-5 transition-colors hover:border-lime/40">
              <h3 className="font-display text-sm font-600 text-lime">{c.t}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-fog">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
