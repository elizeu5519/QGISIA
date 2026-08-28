import { useEffect, useRef, useState } from "react";
import MapCanvas, { MapLayers } from "./MapCanvas";
import {
  ChatMsg,
  LayerAction,
  MODELS,
  ModelId,
  QUICK_COMMANDS,
  generateReply,
  modelMeta,
} from "../lib/aiEngine";
import { usePrefersReducedMotion, useReveal } from "../hooks/useReveal";

const BASE_LAYERS: { key: "municipios" | "rios" | "rodovias"; label: string; tipo: string; cor: string }[] = [
  { key: "municipios", label: "municipios", tipo: "Polígono", cor: "#cfe08a" },
  { key: "rios", label: "rios", tipo: "Linha", cor: "#4a90b5" },
  { key: "rodovias", label: "rodovias", tipo: "Linha", cor: "#9c9488" },
];

const TOOLBAR = [
  { t: "Selecionar", d: "M5 3l6 12 1.8-4.8L17 12 5 3z" },
  { t: "Mover mapa", d: "M9 3v12M9 3 6 6m3-3 3 3M3 9h12M3 9l3-3M3 9l3 3" },
  { t: "Zoom +", d: "M9 5v8M5 9h8" },
  { t: "Zoom −", d: "M5 9h8" },
  { t: "Medir distância", d: "M3 13 13 3l2 2L5 15l-2-2zM6.5 9.5l1.5 1.5M9.5 6.5 11 8" },
  { t: "Identificar feição", d: "M9 5.5v.01M9 8v5" },
];

const now = () => new Date().toLocaleTimeString("pt-BR", { hour12: false });

export default function Simulator() {
  const reduced = usePrefersReducedMotion();
  const wrapRef = useReveal<HTMLDivElement>();
  const chatRef = useRef<HTMLDivElement>(null);
  const consoleRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(2);
  const busyRef = useRef(false);

  const [model, setModel] = useState<ModelId>("gemini");
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [coords, setCoords] = useState("23°33′01″ S, 46°37′59″ W — mova o cursor");
  const [flash, setFlash] = useState(0);
  const [flashOn, setFlashOn] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(true);
  const [layers, setLayers] = useState<MapLayers>({
    municipios: true,
    rios: true,
    rodovias: true,
    buffer: false,
    points: false,
    heat: false,
    labels: false,
    image: false,
    palette: "uso",
  });
  const [logs, setLogs] = useState<string[]>([
    `${now()}  GeoMind 0.9.2 carregado — 3 providers ativos`,
    `${now()}  Conectado: gemini-2.5-pro · gpt-5 · ollama/llama3.3`,
    `${now()}  Projeto 'vale_do_rio.qgz' aberto · 3 camadas · EPSG:4674`,
  ]);
  const [msgs, setMsgs] = useState<ChatMsg[]>([
    {
      id: 1,
      role: "ai",
      model: "gemini",
      text: "Olá! Sou o GeoMind, seu copiloto dentro do QGIS. Peça qualquer coisa em linguagem natural — eu devolvo PyQGIS executável e aplico no canvas. Experimente os atalhos abaixo ou escreva seu comando.",
      meta: "Gemini 2.5 Pro · pronto",
    },
  ]);

  const log = (line: string) => setLogs((l) => [...l.slice(-40), `${now()}  ${line}`]);

  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, thinking]);

  useEffect(() => {
    const el = consoleRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [logs]);

  useEffect(() => {
    if (flash === 0) return;
    setFlashOn(true);
    const t = setTimeout(() => setFlashOn(false), 480);
    return () => clearTimeout(t);
  }, [flash]);

  function applyAction(a?: LayerAction) {
    if (!a) return;
    switch (a) {
      case "buffer":
        setLayers((s) => ({ ...s, buffer: true }));
        log("▶ processing.run('native:buffer', DISTANCE=500, DISSOLVE=True) … ok (0,8 s)");
        break;
      case "points":
        setLayers((s) => ({ ...s, points: true }));
        log("▶ amostras_ia :: 24 feições inseridas em EPSG:4674 … ok");
        break;
      case "heat":
        setLayers((s) => ({ ...s, heat: true }));
        log("▶ qgis:heatmapkerneldensityestimation RADIUS=1200 … ok (1,2 s)");
        break;
      case "image":
        setLayers((s) => ({ ...s, image: true }));
        log("▶ geominde.generate_image(model='gemini-2.5-pro-image') → ia_ortofoto_vale … ok");
        break;
      case "recolor":
        setLayers((s) => ({ ...s, palette: "risco" }));
        log("▶ renderer atualizado → paleta 'Risco de alagamento' · triggerRepaint()");
        break;
      case "stats":
        log("▶ qgis:statisticsbycategories campo=area_km2 … ok");
        break;
      case "labels":
        setLayers((s) => ({ ...s, labels: true }));
        log("▶ rotulamento PAL ativado (campo 'nome', halo 0,8 mm)");
        break;
      case "clear":
        setLayers({
          municipios: true, rios: true, rodovias: true,
          buffer: false, points: false, heat: false, labels: false, image: false, palette: "uso",
        });
        log("▶ camadas geradas removidas · paleta restaurada");
        break;
    }
    setFlash((f) => f + 1);
  }

  function send(raw: string) {
    const text = raw.trim();
    if (!text || busyRef.current) return;
    busyRef.current = true;
    setInput("");
    const userId = ++idRef.current;
    setMsgs((m) => [...m, { id: userId, role: "user", text }]);
    setThinking(true);
    log(`↑ prompt enviado ao ${MODELS.find((x) => x.id === model)?.nome} (${text.length} chars)`);

    const reply = generateReply(text, model);
    const aiId = ++idRef.current;

    window.setTimeout(() => {
      setThinking(false);
      if (reduced) {
        setMsgs((m) => [
          ...m,
          { id: aiId, role: "ai", model, text: reply.text, code: reply.code, action: reply.action, image: reply.image, stats: reply.stats, meta: modelMeta(model) },
        ]);
        busyRef.current = false;
        applyAction(reply.action);
        return;
      }
      setMsgs((m) => [
        ...m,
        { id: aiId, role: "ai", model, text: "", code: reply.code, action: reply.action, image: reply.image, stats: reply.stats, streaming: true },
      ]);
      let i = 0;
      const iv = window.setInterval(() => {
        i += 5 + Math.floor(Math.random() * 5);
        const done = i >= reply.text.length;
        setMsgs((m) =>
          m.map((x) =>
            x.id === aiId
              ? { ...x, text: reply.text.slice(0, i), streaming: !done, meta: done ? modelMeta(model) : undefined }
              : x
          )
        );
        if (done) {
          window.clearInterval(iv);
          busyRef.current = false;
          applyAction(reply.action);
        }
      }, 24);
    }, reduced ? 120 : 750);
  }

  const geradas = [
    { on: layers.buffer, label: "app_rios_500m", tipo: "Buffer", cor: "#2c7da0" },
    { on: layers.points, label: "amostras_ia", tipo: "Ponto", cor: "#e4572e" },
    { on: layers.heat, label: "heatmap_ocorrencias", tipo: "Raster", cor: "#f5a623" },
    { on: layers.labels, label: "rotulos_pal", tipo: "Rótulo", cor: "#123528" },
    { on: layers.image, label: "ia_ortofoto_vale", tipo: "Raster IA", cor: "#e4572e" },
  ];

  const modelInfo = MODELS.find((m) => m.id === model)!;

  return (
    <section id="simulador" className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28" ref={wrapRef}>
      <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">01 · Simulador ao vivo</p>
          <h2 className="mt-3 font-display text-3xl font-700 text-paper sm:text-5xl">
            O painel, rodando <span className="text-lime">agora</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-fog">
          Réplica funcional do dock do GeoMind: converse, execute comandos e veja as camadas
          mudarem no canvas. Nenhum dado sai do seu navegador.
        </p>
      </div>

      {/* janela QGIS */}
      <div data-reveal style={{ "--rd": "120ms" } as React.CSSProperties} className="overflow-hidden border border-paper/15 bg-[#0a1813] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
        {/* title bar */}
        <div className="flex items-center gap-3 border-b border-paper/10 bg-pine/80 px-4 py-2.5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-signal/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber/90" />
            <span className="h-2.5 w-2.5 rounded-full bg-qgis/90" />
          </div>
          <p className="flex-1 truncate text-center font-mono text-[11px] text-fog">
            QGIS 3.40 LTR — vale_do_rio.qgz — <span className="text-lime">GeoMind AI Assistant</span>
          </p>
          <span className="hidden border border-lime/40 bg-lime/10 px-2 py-0.5 font-mono text-[10px] text-lime sm:block">v0.9.2</span>
        </div>

        {/* menu bar */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-paper/10 bg-[#0e211a] px-2 py-1 font-mono text-[11px] text-fog/80">
          {["Projeto", "Editar", "Exibir", "Camadas", "Vetor", "Raster", "Processar", "Plugins", "Configurações", "Ajuda"].map((m) => (
            <span key={m} className="cursor-default whitespace-nowrap px-2 py-0.5 transition-colors hover:bg-lime/15 hover:text-lime">
              {m}
            </span>
          ))}
        </div>

        {/* toolbar */}
        <div className="flex items-center gap-1 border-b border-paper/10 bg-[#0e211a] px-3 py-1.5">
          {TOOLBAR.map((t) => (
            <button
              key={t.t}
              title={t.t}
              className="group border border-transparent p-1.5 text-fog/70 transition-all hover:border-lime/40 hover:bg-lime/10 hover:text-lime"
            >
              <svg viewBox="0 0 18 18" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d={t.d} />
              </svg>
            </button>
          ))}
          <span className="mx-2 h-4 w-px bg-paper/15" />
          <span className="font-mono text-[10px] uppercase tracking-widest text-fog/50">ferramentas ativas: 42</span>
        </div>

        {/* corpo */}
        <div className="grid lg:grid-cols-[210px_1fr_340px]">
          {/* painel de camadas */}
          <div className="border-b border-paper/10 bg-[#0c1d16] p-3 lg:border-b-0 lg:border-r">
            <p className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-fog/60">
              Camadas
              <span className="text-lime">{BASE_LAYERS.filter((b) => layers[b.key]).length + geradas.filter((g) => g.on).length}</span>
            </p>
            <p className="mb-1 mt-1 font-mono text-[10px] text-fog/40">▾ vale_do_rio.qgz</p>
            {BASE_LAYERS.map((b) => (
              <label key={b.key} className="group flex cursor-pointer items-center gap-2 px-1 py-1.5 transition-colors hover:bg-paper/5">
                <button
                  onClick={() => setLayers((s) => ({ ...s, [b.key]: !s[b.key] }))}
                  className={`flex h-3.5 w-3.5 items-center justify-center border transition-colors ${layers[b.key] ? "border-lime bg-lime" : "border-fog/50"}`}
                  aria-label={`Alternar visibilidade de ${b.label}`}
                >
                  {layers[b.key] && (
                    <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 text-ink" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1.5 5.5 4 8l4.5-6" /></svg>
                  )}
                </button>
                <svg viewBox="0 0 14 14" className="h-3.5 w-3.5 shrink-0" aria-hidden>
                  {b.tipo === "Polígono" ? (
                    <rect x="2" y="2" width="10" height="10" fill={b.cor} stroke="#0d1f1a" strokeWidth="1" />
                  ) : (
                    <path d="M1 11 C5 5 9 9 13 3" stroke={b.cor} strokeWidth="2.4" fill="none" strokeLinecap="round" />
                  )}
                </svg>
                <span className={`truncate font-mono text-[11.5px] transition-colors ${layers[b.key] ? "text-paper" : "text-fog/40 line-through"}`}>
                  {b.label}
                </span>
              </label>
            ))}

            <p className="mb-1 mt-4 font-mono text-[10px] text-lime/70">▾ geradas_pelo_geominde</p>
            {geradas.filter((g) => g.on).length === 0 && (
              <p className="px-1 py-1 font-mono text-[10.5px] italic text-fog/35">— peça algo ao assistente —</p>
            )}
            {geradas.map((g) =>
              g.on ? (
                <div key={g.label} className="layer-pop flex items-center gap-2 px-1 py-1.5">
                  <span className="flex h-3.5 w-3.5 items-center justify-center border border-lime bg-lime">
                    <svg viewBox="0 0 10 10" className="h-2.5 w-2.5 text-ink" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1.5 5.5 4 8l4.5-6" /></svg>
                  </span>
                  <span className="h-3 w-3 shrink-0 border border-ink" style={{ background: g.cor }} />
                  <span className="truncate font-mono text-[11.5px] text-paper">{g.label}</span>
                  <span className="ml-auto font-mono text-[9px] uppercase text-fog/40">{g.tipo}</span>
                </div>
              ) : null
            )}

            <button
              onClick={() => send("Limpar camadas geradas e restaurar o projeto")}
              className="mt-5 w-full border border-paper/15 px-2 py-1.5 font-mono text-[10.5px] uppercase tracking-widest text-fog transition-all hover:border-signal/60 hover:text-signal"
            >
              ↺ restaurar projeto
            </button>
          </div>

          {/* canvas */}
          <div className="relative border-b border-paper/10 lg:border-b-0 lg:border-r">
            <MapCanvas layers={layers} onCoords={setCoords} />
            <div
              className={`pointer-events-none absolute inset-0 bg-lime/25 transition-opacity duration-500 ${flashOn ? "opacity-100" : "opacity-0"}`}
            />
            {thinking && (
              <div className="absolute left-3 top-3 flex items-center gap-2 border border-paper/15 bg-ink/85 px-3 py-1.5 font-mono text-[11px] text-lime backdrop-blur-sm">
                <span className="animate-blink">▍</span> consultando {modelInfo.curto}…
              </div>
            )}
          </div>

          {/* dock do assistente */}
          <div className="flex max-h-[620px] flex-col bg-[#0c1d16] lg:max-h-none">
            <div className="border-b border-paper/10 p-3">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 font-display text-[12px] font-600 text-paper">
                  <svg viewBox="0 0 16 16" className="h-4 w-4 text-lime" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                    <path d="M8 1.5 9.8 6 14.5 8 9.8 10 8 14.5 6.2 10 1.5 8 6.2 6 8 1.5Z" strokeLinejoin="round" />
                  </svg>
                  GeoMind Assistant
                </p>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping-dot absolute h-full w-full rounded-full bg-lime" />
                  <span className="relative h-2 w-2 rounded-full bg-lime" />
                </span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-1">
                {MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => { setModel(m.id); log(`provider alterado → ${m.nome}`); }}
                    className={`border px-1 py-1.5 font-mono text-[10.5px] transition-all ${
                      model === m.id
                        ? "border-lime/70 bg-lime/15 text-lime"
                        : "border-paper/10 text-fog/60 hover:border-paper/30 hover:text-paper"
                    }`}
                  >
                    <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: m.cor }} />
                    {m.curto}
                  </button>
                ))}
              </div>
              <p className="mt-2 font-mono text-[10px] text-fog/45">{modelInfo.descricao}</p>
            </div>

            <div ref={chatRef} className="slim-scroll flex-1 space-y-4 overflow-y-auto p-3 lg:min-h-[300px]">
              {msgs.map((m) =>
                m.role === "user" ? (
                  <div key={m.id} className="ml-6 border border-fern/50 bg-fern/25 px-3 py-2">
                    <p className="font-mono text-[10px] uppercase tracking-widest text-lime/80">você</p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-paper">{m.text}</p>
                  </div>
                ) : (
                  <div key={m.id} className="mr-2 border border-paper/10 bg-pine/50 px-3 py-2.5">
                    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest" style={{ color: MODELS.find((x) => x.id === (m.model ?? model))?.cor }}>
                      <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor" aria-hidden><path d="M8 1.5 9.8 6 14.5 8 9.8 10 8 14.5 6.2 10 1.5 8 6.2 6 8 1.5Z" /></svg>
                      {MODELS.find((x) => x.id === (m.model ?? model))?.curto}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-paper/90">
                      {m.text}
                      {m.streaming && <span className="animate-blink text-lime">▍</span>}
                    </p>

                    {m.stats && !m.streaming && (
                      <div className="mt-3 space-y-1.5 border-t border-paper/10 pt-2.5">
                        {m.stats.map((s) => (
                          <div key={s.label} className="flex items-center gap-2">
                            <span className="w-24 shrink-0 font-mono text-[10px] text-fog">{s.label}</span>
                            <div className="h-2 flex-1 bg-ink">
                              <div className="h-full transition-[width] duration-700" style={{ width: `${s.value}%`, background: s.color }} />
                            </div>
                            <span className="w-9 text-right font-mono text-[10px] text-paper">{s.value}%</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {m.image && !m.streaming && (
                      <figure className="mt-3 border border-amber/40">
                        <img src={m.image} alt="Imagem gerada por IA: ortofoto sintética do vale" className="block h-36 w-full object-cover" loading="lazy" />
                        <figcaption className="flex items-center justify-between bg-amber/10 px-2 py-1 font-mono text-[9.5px] text-amber">
                          <span>ia_ortofoto_vale · 1024×768</span>
                          <span className="text-lime">adicionada ✓</span>
                        </figcaption>
                      </figure>
                    )}

                    {m.code && !m.streaming && (
                      <div className="codebox mt-3 border border-lime/25 bg-ink">
                        <div className="flex items-center justify-between border-b border-lime/20 px-2 py-1">
                          <span className="font-mono text-[9.5px] uppercase tracking-widest text-lime">PyQGIS · executado ✓</span>
                          <span className="font-mono text-[9.5px] text-fog/50">auditável</span>
                        </div>
                        <pre className="slim-scroll max-h-40 overflow-auto whitespace-pre-wrap px-2.5 py-2 font-mono text-[10.5px] leading-relaxed text-lime/85">
{m.code}
                        </pre>
                      </div>
                    )}

                    {m.meta && !m.streaming && (
                      <p className="mt-2 text-right font-mono text-[9.5px] text-fog/40">{m.meta}</p>
                    )}
                  </div>
                )
              )}
              {thinking && (
                <div className="mr-2 flex items-center gap-1.5 border border-paper/10 bg-pine/50 px-3 py-2.5">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" style={{ animationDelay: `${i * 0.18}s` }} />
                  ))}
                  <span className="ml-1 font-mono text-[10px] text-fog/50">interpretando geometrias…</span>
                </div>
              )}
            </div>

            <div className="border-t border-paper/10 p-3">
              <div className="mb-2 flex flex-wrap gap-1.5">
                {QUICK_COMMANDS.map((c) => (
                  <button
                    key={c}
                    onClick={() => send(c)}
                    className="border border-paper/12 bg-ink/50 px-2 py-1 text-left font-mono text-[10px] text-fog transition-all hover:-translate-y-0.5 hover:border-lime/50 hover:text-lime"
                  >
                    {c}
                  </button>
                ))}
              </div>
              <form
                className="flex gap-1.5"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ex.: crie um buffer de 500 m nos rios"
                  className="min-w-0 flex-1 border border-paper/15 bg-ink px-3 py-2 font-mono text-[12px] text-paper placeholder:text-fog/35 focus:border-lime/60 focus:outline-none"
                  aria-label="Mensagem para o assistente GeoMind"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="border border-lime/60 bg-lime px-3 text-ink transition-all enabled:hover:bg-paper disabled:opacity-30"
                  aria-label="Enviar comando"
                >
                  <svg viewBox="0 0 18 18" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                    <path d="M2.5 9 15.5 3 11 15.5 8.5 10 2.5 9Z" strokeLinejoin="round" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* console */}
        {consoleOpen && (
          <div className="border-t border-paper/10 bg-[#08130e]">
            <div ref={consoleRef} className="slim-scroll max-h-24 overflow-y-auto px-4 py-2 font-mono text-[10.5px] leading-relaxed text-fog/75">
              {logs.map((l, i) => (
                <p key={i} className={l.includes("▶") || l.includes("↑") ? "text-lime/90" : undefined}>
                  <span className="mr-2 text-fog/35">›</span>
                  {l}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* status bar */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-paper/10 bg-pine/80 px-4 py-1.5 font-mono text-[10.5px] text-fog">
          <button
            onClick={() => setConsoleOpen((v) => !v)}
            className="flex items-center gap-1.5 transition-colors hover:text-lime"
          >
            <svg viewBox="0 0 14 14" className={`h-3 w-3 transition-transform ${consoleOpen ? "rotate-90" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M5 3l4 4-4 4" strokeLinecap="round" /></svg>
            Console Python
          </button>
          <span className="hidden text-lime sm:inline">{coords}</span>
          <span className="ml-auto hidden md:inline">Escala 1:50.000</span>
          <span className="text-amber">EPSG:4674 · SIRGAS 2000</span>
          <span className="hidden text-fog/50 lg:inline">Render 42 ms</span>
        </div>
      </div>

      <p data-reveal className="mt-4 text-center font-mono text-[11px] text-fog/50">
        * simulação fiel do fluxo real — no QGIS, os comandos executam PyQGIS de verdade, com confirmação antes de cada alteração
      </p>
    </section>
  );
}
