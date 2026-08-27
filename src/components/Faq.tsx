import { useReveal } from "../hooks/useReveal";

const ITEMS = [
  {
    q: "A IA pode modificar meus dados sem eu perceber?",
    a: "Não. Todo comando que altera camadas gera um plano visível — algoritmo, parâmetros, camada de saída — e só executa após o clique em 'Executar'. Camadas de memória ('memory:') são o padrão, então o dado original em disco nunca é sobrescrito sem exportação explícita.",
  },
  {
    q: "Minhas geometrias são enviadas para a nuvem?",
    a: "Por padrão, apenas metadados resumidos: CRS, extensão, contagem de feições e nomes/campos. Geometrias completas só saem da máquina se você ativar explicitamente o modo 'contexto profundo' — e nunca no provider Ollama, que roda localmente.",
  },
  {
    q: "Quanto custa usar o plugin?",
    a: "O plugin é open-source (GPL-2). Você paga apenas o consumo das APIs: uma sessão típica de edição custa menos de US$ 0,02 no Gemini. Com Ollama, o custo é zero e funciona sem internet.",
  },
  {
    q: "Quais versões do QGIS são suportadas?",
    a: "QGIS 3.28 (LTR) em diante, incluindo a 3.40 LTR, em Windows, Linux e macOS. O plugin usa apenas a API pública do PyQGIS e o Processing — nada de hacks internos que quebram a cada lançamento.",
  },
  {
    q: "Como funciona a geração de imagens?",
    a: "O prompt vai para o endpoint de imagem do provider escolhido (Gemini Imagen ou gpt-image-1). O PNG volta, é salvo em cache e carregado como QgsRasterLayer. Depois você pode georreferenciar com 4 pontos de controle usando a ferramenta nativa do QGIS.",
  },
  {
    q: "Dá para usar com outros modelos além de Gemini e ChatGPT?",
    a: "Sim. Qualquer endpoint compatível com OpenAI API funciona — Anthropic via proxy, vLLM, LM Studio, ou servidores corporativos. Basta apontar a URL base nas configurações do provider.",
  },
];

export default function Faq() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="faq" className="relative z-10 border-t border-paper/10 py-20 sm:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:grid lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-24 lg:self-start" data-reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">07 · FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-700 leading-tight text-paper sm:text-5xl">
            Perguntas de quem <span className="text-signal">desconfia</span> — com razão
          </h2>
          <p className="mt-4 max-w-sm leading-relaxed text-fog">
            Colocar uma IA dentro do SIG exige confiança. Aqui está exatamente o que acontece com
            cada byte.
          </p>
          <div className="mt-8 border border-paper/12 bg-pine/50 p-5 font-mono text-[11.5px] leading-relaxed text-fog">
            <p className="text-lime">$ geominde --diagnose</p>
            <p className="mt-1">providers: 3 ok · keyring: seguro</p>
            <p>telemetria: desligada · logs: locais</p>
          </div>
        </div>

        <div className="mt-10 space-y-2.5 lg:mt-0">
          {ITEMS.map((it, i) => (
            <details key={it.q} className="faq group border border-paper/12 bg-pine/40 transition-colors open:border-lime/50 open:bg-pine/70" data-reveal style={{ "--rd": `${i * 60}ms` } as React.CSSProperties}>
              <summary className="flex items-center justify-between gap-4 px-5 py-4">
                <span className="font-display text-[15px] font-500 text-paper transition-colors group-hover:text-lime sm:text-base">
                  {it.q}
                </span>
                <span className="faq-chev flex h-7 w-7 shrink-0 items-center justify-center border border-paper/20 text-lime">
                  <svg viewBox="0 0 14 14" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <path d="M7 2v10M2 7h10" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="border-t border-paper/10 px-5 py-4 text-sm leading-relaxed text-fog">
                {it.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
