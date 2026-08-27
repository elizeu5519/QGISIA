import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

const FILES: Record<string, { nome: string; lang: string; conteudo: string }> = {
  console: {
    nome: "terminal",
    lang: "bash",
    conteudo: `# 1 · copie o plugin para o diretório de plugins
git clone https://github.com/geominde/geominde-qgis \\
  ~/.local/share/QGIS/QGIS3/profiles/default/python/plugins/geominde

# 2 · (opcional) reinstale o painel após atualizar
# no QGIS: Complementos → Gerenciar → ative "GeoMind AI Assistant"

# 3 · modo offline local
ollama pull llama3.3`,
  },
  metadata: {
    nome: "metadata.txt",
    lang: "ini",
    conteudo: `[general]
name=GeoMind AI Assistant
qgisMinimumVersion=3.28
description=Gemini & ChatGPT dentro do QGIS — pesquisa,
    edição de camadas por linguagem natural e geração
    de imagens com IA.
version=0.9.2
author=GeoMinde Collective
tags=ai,gemini,chatgpt,llm,geoprocessamento,imagens
homepage=https://geominde.dev
experimental=False`,
  },
  dock: {
    nome: "geominde_dock.py",
    lang: "python",
    conteudo: `class GeoMindDock(QgsDockWidget):
    """Painel lateral: chat + provider Gemini/ChatGPT/Ollama."""

    def run_prompt(self, prompt: str) -> None:
        ctx = ProjectContext.collect(self.iface)   # CRS, camadas, schema
        plan = self.provider.ask(prompt, ctx)       # devolve JSON de passos

        for step in plan.steps:                     # sempre PyQGIS auditável
            if not ConfirmDialog(step).exec():      # usuário confirma
                return
            processing.run(step.alg, step.params)
            self.log(f"executado: {step.alg}")      # rastro no console

    def generate_image(self, prompt: str) -> None:
        b64 = self.provider.image(prompt, size="1024x768")
        path = save_temp(b64, "geominde.png")
        QgsProject.instance().addMapLayer(
            QgsRasterLayer(path, f"ia_{slug(prompt)}"))`,
  },
};

const STEPS = [
  { n: "01", t: "Instale o plugin", d: "Clone o repositório na pasta de plugins do seu perfil QGIS — ou instale pelo repositório oficial a partir da 3.40." },
  { n: "02", t: "Conecte um modelo", d: "Cole sua chave Gemini ou OpenAI nas configurações (gravada no keyring) — ou aponte para o Ollama local, sem chave alguma." },
  { n: "03", t: "Abra o dock e converse", d: "O painel lateral aparece com o atalho Ctrl+Shift+G. Comandos de edição pedem confirmação; pesquisas respondem na hora." },
];

export default function Install() {
  const ref = useReveal<HTMLDivElement>();
  const [tab, setTab] = useState<keyof typeof FILES>("console");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(FILES[tab].conteudo);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="instalacao" className="relative z-10 border-t border-paper/10 py-20 sm:py-28">
      <div ref={ref} className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr]">
        {/* coluna fixa */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">05 · Instalação</p>
            <h2 className="mt-3 font-display text-3xl font-700 leading-tight text-paper sm:text-5xl">
              Do clone ao primeiro <span className="text-lime">buffer</span> em 3 minutos
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-fog">
              Python puro, sem compilação, compatível com QGIS 3.28+ em Windows, Linux e macOS.
              As dependências (httpx, keyring) já vêm empacotadas no zip de lançamento.
            </p>
          </div>
          <ol className="mt-10 space-y-8">
            {STEPS.map((s, i) => (
              <li key={s.n} data-reveal style={{ "--rd": `${i * 90}ms` } as React.CSSProperties} className="group flex gap-5">
                <span className="font-display text-2xl font-800 text-lime/30 transition-colors group-hover:text-lime sm:text-3xl">{s.n}</span>
                <div className="border-b border-paper/10 pb-6">
                  <h3 className="font-display text-base font-600 text-paper sm:text-lg">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-fog">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
          <a
            href="#simulador"
            data-reveal
            className="mt-8 inline-flex items-center gap-2 border border-lime/60 bg-lime/10 px-5 py-3 text-sm font-600 text-lime transition-all hover:bg-lime hover:text-ink"
          >
            geominde-qgis-0.9.2.zip · 4,1 MB
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <path d="M8 2v8m0 0 3-3M8 10 5 7M3 13h10" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        {/* coluna de código */}
        <div data-reveal style={{ "--rd": "120ms" } as React.CSSProperties}>
          <div className="border border-paper/12 bg-[#08130e] shadow-[0_30px_80px_rgba(0,0,0,0.4)]">
            <div className="flex flex-wrap items-center gap-1 border-b border-paper/10 bg-pine/60 px-3 pt-2">
              {(Object.keys(FILES) as (keyof typeof FILES)[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setTab(k)}
                  className={`border-b-2 px-3 py-2 font-mono text-[11px] transition-colors ${
                    tab === k ? "border-lime text-lime" : "border-transparent text-fog/60 hover:text-paper"
                  }`}
                >
                  {FILES[k].nome}
                </button>
              ))}
              <button
                onClick={copy}
                className="ml-auto mb-1 flex items-center gap-1.5 border border-paper/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-fog transition-all hover:border-lime/60 hover:text-lime"
              >
                {copied ? (
                  <>
                    <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M2 7.5 5.5 11 12 3.5" strokeLinecap="round" /></svg>
                    copiado
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 14 14" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden><rect x="4.5" y="4.5" width="7" height="7" rx="1" /><path d="M9.5 4.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" /></svg>
                    copiar
                  </>
                )}
              </button>
            </div>
            <pre className="codebox slim-scroll max-h-[520px] overflow-auto p-5 font-mono text-[12px] leading-relaxed text-fog">
              {FILES[tab].conteudo}
            </pre>
          </div>
          <p className="mt-3 font-mono text-[11px] text-fog/50">
            $ sha256: 9f2c…b7e1 · assinado · <span className="text-lime">3.4k ★</span> no repositório
          </p>
        </div>
      </div>
    </section>
  );
}
