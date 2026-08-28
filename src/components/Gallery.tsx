import { IMG_AEREA, IMG_NDVI, IMG_NOTURNA } from "../lib/aiEngine";
import { useReveal } from "../hooks/useReveal";

const ITEMS = [
  {
    src: IMG_AEREA,
    prompt: "ortofoto aérea do vale do rio com zona urbana e lavouras",
    model: "Gemini Imagen 4",
    uso: "Base visual para relatório de campo",
    size: "1024×768 · carregada como raster",
  },
  {
    src: IMG_NDVI,
    prompt: "raster NDVI da bacia, rampa vermelho→verde",
    model: "GPT-5 + gpt-image-1",
    uso: "Figura de artigo / mapa síntese",
    size: "1024×768 · georreferenciável",
  },
  {
    src: IMG_NOTURNA,
    prompt: "composição noturna VIIRS da cidade costeira",
    model: "Gemini Imagen 4",
    uso: "Análise de expansão urbana",
    size: "1024×768 · composição noturna",
  },
];

export default function Gallery() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="galeria" className="relative z-10 border-t border-paper/10 bg-[#0a1813]/60 py-20 sm:py-28">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-lime">04 · Galeria</p>
          <h2 className="mt-3 font-display text-3xl font-700 text-paper sm:text-5xl">
            Imagens geradas <span className="text-amber">dentro do mapa</span>
          </h2>
          <p className="mt-4 leading-relaxed text-fog">
            Saídas reais do fluxo de geração: o prompt sai do chat, volta como PNG e é registrado no
            painel de camadas — pronto para compor layouts de impressão.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {ITEMS.map((it, i) => (
            <figure
              key={it.model + i}
              data-reveal
              style={{ "--rd": `${i * 100}ms` } as React.CSSProperties}
              className="group border border-paper/12 bg-pine/60"
            >
              <div className="relative overflow-hidden">
                <img
                  src={it.src}
                  alt={it.prompt}
                  loading="lazy"
                  className="block aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute left-3 top-3 border border-amber/60 bg-ink/80 px-2 py-1 font-mono text-[9.5px] uppercase tracking-widest text-amber backdrop-blur-sm">
                  {it.model}
                </span>
                <span className="absolute bottom-3 right-3 translate-y-2 font-mono text-[10px] text-lime opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  adicionada ao projeto ✓
                </span>
              </div>
              <figcaption className="p-5">
                <p className="font-mono text-[11px] leading-relaxed text-fog">
                  <span className="text-lime">prompt ›</span> "{it.prompt}"
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-paper/10 pt-3">
                  <span className="text-[12px] font-500 text-paper">{it.uso}</span>
                  <span className="font-mono text-[9.5px] text-fog/50">{it.size}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
