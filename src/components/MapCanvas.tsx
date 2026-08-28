import { IMG_AEREA } from "../lib/aiEngine";

export interface MapLayers {
  municipios: boolean;
  rios: boolean;
  rodovias: boolean;
  buffer: boolean;
  points: boolean;
  heat: boolean;
  labels: boolean;
  image: boolean;
  palette: "uso" | "risco";
}

const MUNICIPIOS: { nome: string; pts: string; uso: string; risco: string; lx: number; ly: number }[] = [
  { nome: "Serra Alta", pts: "0,0 320,0 300,120 210,180 90,150 0,220", uso: "#cfe08a", risco: "#b8d98e", lx: 150, ly: 92 },
  { nome: "Campina do Norte", pts: "320,0 800,0 800,160 620,210 480,140 300,120", uso: "#e7d78f", risco: "#f2c14e", lx: 555, ly: 92 },
  { nome: "Vale Verde", pts: "300,120 480,140 520,300 380,380 260,320 210,180", uso: "#dd9f7f", risco: "#e4572e", lx: 388, ly: 248 },
  { nome: "Ribeirão Claro", pts: "0,220 90,150 210,180 260,320 180,420 0,400", uso: "#79a95e", risco: "#b8d98e", lx: 118, ly: 292 },
  { nome: "Baixada Grande", pts: "0,400 180,420 160,560 0,560", uso: "#e7d78f", risco: "#f2c14e", lx: 82, ly: 484 },
  { nome: "Campos do Sul", pts: "260,320 380,380 380,560 160,560 180,420", uso: "#c4dc7e", risco: "#b8d98e", lx: 268, ly: 468 },
  { nome: "Boa Vista", pts: "480,140 620,210 800,160 800,360 600,420 520,300", uso: "#79a95e", risco: "#f2c14e", lx: 655, ly: 282 },
  { nome: "Lagoa Nova", pts: "520,300 600,420 800,360 800,560 380,560 380,380", uso: "#cfe08a", risco: "#e4572e", lx: 596, ly: 480 },
];

const RIO_PRINCIPAL = "M 60,40 C 140,120 180,200 260,260 C 330,312 400,380 470,430 C 540,478 620,500 700,532";
const RIO_AFLUENTE = "M 500,58 C 470,140 480,205 520,300";

const PONTOS: [number, number][] = [
  [120, 120], [180, 88], [240, 150], [300, 78], [362, 130], [432, 100], [502, 162], [562, 120],
  [642, 92], [702, 152], [152, 240], [222, 282], [312, 240], [392, 262], [472, 232], [542, 282],
  [612, 252], [692, 302], [202, 362], [282, 422], [352, 472], [432, 432], [522, 472], [602, 432],
];

interface Props {
  layers: MapLayers;
  onCoords: (text: string) => void;
}

export default function MapCanvas({ layers, onCoords }: Props) {
  const fill = (m: (typeof MUNICIPIOS)[number]) =>
    layers.palette === "uso" ? m.uso : m.risco;

  return (
    <svg
      viewBox="0 0 800 560"
      className="block h-auto w-full select-none"
      role="img"
      aria-label="Canvas de mapa do simulador com camadas vetoriais"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 800;
        const y = ((e.clientY - r.top) / r.height) * 560;
        const lon = -47.1 + (x / 800) * 0.75;
        const lat = -23.3 - (y / 560) * 0.55;
        onCoords(`${Math.abs(lat).toFixed(5)}° S, ${Math.abs(lon).toFixed(5)}° W`);
      }}
      onMouseLeave={() => onCoords("— fora do extent —")}
    >
      <defs>
        <radialGradient id="heatg">
          <stop offset="0%" stopColor="#e4572e" stopOpacity="0.75" />
          <stop offset="45%" stopColor="#f5a623" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#f5a623" stopOpacity="0" />
        </radialGradient>
        <clipPath id="imgclip">
          <rect x="200" y="110" width="340" height="270" rx="4" />
        </clipPath>
      </defs>

      {/* fundo + graticulado */}
      <rect width="800" height="560" fill="#eef2e4" />
      {[100, 200, 300, 400, 500, 600, 700].map((x) => (
        <line key={`v${x}`} x1={x} y1="0" x2={x} y2="560" stroke="#123528" strokeOpacity="0.07" />
      ))}
      {[100, 200, 300, 400, 500].map((y) => (
        <line key={`h${y}`} x1="0" y1={y} x2="800" y2={y} stroke="#123528" strokeOpacity="0.07" />
      ))}
      <g fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fill="#123528" opacity="0.55">
        <text x="104" y="14">46°55′W</text>
        <text x="404" y="14">46°45′W</text>
        <text x="700" y="14">46°35′W</text>
        <text x="6" y="144">23°35′S</text>
        <text x="6" y="424">23°50′S</text>
      </g>

      {/* municípios */}
      {layers.municipios && (
        <g>
          {MUNICIPIOS.map((m) => (
            <polygon
              key={m.nome}
              points={m.pts}
              fill={fill(m)}
              stroke="#f2f5ec"
              strokeWidth="2.5"
              strokeLinejoin="round"
              className="transition-[fill] duration-700"
            />
          ))}
        </g>
      )}

      {/* heatmap (abaixo dos rios) */}
      {layers.heat && (
        <g className="layer-pop">
          <circle cx="470" cy="430" r="95" fill="url(#heatg)" />
          <circle cx="362" cy="252" r="75" fill="url(#heatg)" />
          <circle cx="620" cy="478" r="85" fill="url(#heatg)" />
        </g>
      )}

      {/* rios + lago */}
      {layers.rios && (
        <g fill="none" strokeLinecap="round">
          <path d={RIO_PRINCIPAL} stroke="#4a90b5" strokeWidth="5.5" className="draw-anim" style={{ "--dash": 900 } as React.CSSProperties} />
          <path d={RIO_AFLUENTE} stroke="#4a90b5" strokeWidth="3.5" className="draw-anim" style={{ "--dash": 400 } as React.CSSProperties} />
          <ellipse cx="645" cy="468" rx="56" ry="30" fill="#7fb3cc" stroke="#4a90b5" strokeWidth="2.5" transform="rotate(-12 645 468)" />
        </g>
      )}

      {/* buffer */}
      {layers.buffer && (
        <g className="layer-pop" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={RIO_PRINCIPAL} stroke="#2c7da0" strokeOpacity="0.22" strokeWidth="40" />
          <path d={RIO_AFLUENTE} stroke="#2c7da0" strokeOpacity="0.22" strokeWidth="40" />
          <path d={RIO_PRINCIPAL} stroke="#2c7da0" strokeOpacity="0.8" strokeWidth="1.4" strokeDasharray="6 5" />
          <path d={RIO_AFLUENTE} stroke="#2c7da0" strokeOpacity="0.8" strokeWidth="1.4" strokeDasharray="6 5" />
          <ellipse cx="645" cy="468" rx="76" ry="50" fill="#2c7da0" fillOpacity="0.12" stroke="#2c7da0" strokeOpacity="0.8" strokeWidth="1.4" strokeDasharray="6 5" transform="rotate(-12 645 468)" />
        </g>
      )}

      {/* rodovias */}
      {layers.rodovias && (
        <g fill="none" strokeLinecap="round">
          <path d="M0,302 L240,262 L430,242 L800,192" stroke="#9c9488" strokeWidth="6.5" />
          <path d="M0,302 L240,262 L430,242 L800,192" stroke="#ffffff" strokeWidth="3.2" />
          <path d="M330,0 L356,180 L380,380 L362,560" stroke="#9c9488" strokeWidth="5" />
          <path d="M330,0 L356,180 L380,380 L362,560" stroke="#ffffff" strokeWidth="2.4" />
        </g>
      )}

      {/* raster gerado por IA */}
      {layers.image && (
        <g className="layer-pop">
          <image href={IMG_AEREA} x="200" y="110" width="340" height="270" clipPath="url(#imgclip)" preserveAspectRatio="xMidYMid slice" opacity="0.94" />
          <rect x="200" y="110" width="340" height="270" fill="none" stroke="#f5a623" strokeWidth="2" strokeDasharray="8 5" rx="4" />
          {[[200, 110], [540, 110], [200, 380], [540, 380]].map(([x, y], i) => (
            <rect key={i} x={x - 5} y={y - 5} width="10" height="10" fill="#f5a623" stroke="#0d1f1a" strokeWidth="1" />
          ))}
        </g>
      )}

      {/* pontos de amostra */}
      {layers.points && (
        <g className="layer-pop">
          {PONTOS.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="4.2" fill="#e4572e" stroke="#f2f5ec" strokeWidth="1.6" />
          ))}
        </g>
      )}

      {/* rótulos */}
      {layers.labels && (
        <g className="layer-pop" fontFamily="IBM Plex Sans, sans-serif" fontSize="12.5" fontWeight="600" textAnchor="middle">
          {MUNICIPIOS.map((m) => (
            <text key={m.nome} x={m.lx} y={m.ly} stroke="#f2f5ec" strokeWidth="3.5" paintOrder="stroke">
              {m.nome}
            </text>
          ))}
        </g>
      )}

      {/* norte + escala */}
      <g transform="translate(756,52)">
        <path d="M0,-26 L9,10 L0,3 L-9,10 Z" fill="#123528" />
        <text y="-32" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="11" fontWeight="600" fill="#123528">N</text>
      </g>
      <g transform="translate(28,522)" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#123528">
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={i * 42} y="0" width="42" height="7" fill={i % 2 ? "#f2f5ec" : "#123528"} stroke="#123528" strokeWidth="1" />
        ))}
        <text x="0" y="20">0</text>
        <text x="76" y="20">2</text>
        <text x="156" y="20">4 km</text>
      </g>

      {/* moldura */}
      <rect x="1" y="1" width="798" height="558" fill="none" stroke="#123528" strokeWidth="2" />
    </svg>
  );
}
