export type ModelId = "gemini" | "chatgpt" | "ollama";

export interface ModelInfo {
  id: ModelId;
  nome: string;
  curto: string;
  cor: string;
  descricao: string;
  latencia: string;
  custo: string;
  forca: string;
  offline: boolean;
}

export const MODELS: ModelInfo[] = [
  {
    id: "gemini",
    nome: "Gemini 2.5 Pro",
    curto: "Gemini",
    cor: "#2c7da0",
    descricao: "Janela de 2M de tokens: cabe o metadado do projeto inteiro.",
    latencia: "~1,1 s",
    custo: "US$ 0,0012 / 1k tok",
    forca: "Análise longa + geração de imagem nativa",
    offline: false,
  },
  {
    id: "chatgpt",
    nome: "GPT-5 (OpenAI)",
    curto: "ChatGPT",
    cor: "#f5a623",
    descricao: "Raciocínio forte para modelagem e geoprocessamento complexo.",
    latencia: "~1,6 s",
    custo: "US$ 0,0025 / 1k tok",
    forca: "Cadeias de geoprocessamento + imagens gpt-image",
    offline: false,
  },
  {
    id: "ollama",
    nome: "Ollama local",
    curto: "Ollama",
    cor: "#9bc53d",
    descricao: "Llama 3.3 / Qwen2.5 rodando na sua máquina. Dados nunca saem.",
    latencia: "~3,4 s",
    custo: "Grátis",
    forca: "Dados sensíveis + modo offline em campo",
    offline: true,
  },
];

export type LayerAction =
  | "buffer"
  | "points"
  | "heat"
  | "image"
  | "recolor"
  | "stats"
  | "labels"
  | "clear";

export interface AiReply {
  text: string;
  code?: string;
  action?: LayerAction;
  image?: string;
  stats?: { label: string; value: number; color: string }[];
}

export interface ChatMsg {
  id: number;
  role: "user" | "ai";
  text: string;
  model?: ModelId;
  code?: string;
  action?: LayerAction;
  image?: string;
  stats?: AiReply["stats"];
  streaming?: boolean;
  meta?: string;
}

export const IMG_AEREA =
  "https://image.qwenlm.ai/generated-images/4ede288d-c922-40e2-a8a6-4c3006ec58fc/_result.png";
export const IMG_NDVI =
  "https://image.qwenlm.ai/generated-images/77555c73-5819-4172-8316-7c4c6f7e32da/_result.png";
export const IMG_NOTURNA =
  "https://image.qwenlm.ai/generated-images/6efe8112-cd78-4366-93a2-4eb960b1917c/_result.png";

const CODE_BUFFER = `from qgis import processing

# GeoMind :: buffer de 500 m ao longo dos rios
result = processing.run("native:buffer", {
    'INPUT': QgsProject.instance().mapLayersByName('rios')[0],
    'DISTANCE': 500,
    'SEGMENTS': 32,
    'DISSOLVE': True,
    'OUTPUT': 'memory:app_rios_500m'
})
QgsProject.instance().addMapLayer(result['OUTPUT'])
iface.messageBar().pushMessage("GeoMind", "Buffer aplicado ✓")`;

const CODE_PONTOS = `import random
from qgis.core import QgsVectorLayer, QgsFeature, QgsPointXY

# GeoMind :: 24 pontos de amostra estratificados
pts = QgsVectorLayer('Point?crs=EPSG:4674', 'amostras_ia', 'memory')
pr = pts.dataProvider()
for i in range(24):
    f = QgsFeature()
    f.setGeometry(QgsGeometry.fromPointXY(QgsPointXY(
        random.uniform(-46.87, -46.52),
        random.uniform(-23.68, -23.41))))
    f.setAttributes([i + 1, 'coleta_pendente'])
    pr.addFeature(f)
QgsProject.instance().addMapLayer(pts)`;

const CODE_HEAT = `from qgis import processing

# GeoMind :: densidade de kernel (raio 1.200 m)
processing.run("qgis:heatmapkerneldensityestimation", {
    'INPUT': iface.activeLayer(),
    'RADIUS': 1200,
    'PIXEL_SIZE': 25,
    'DECAY': 2.5,
    'OUTPUT': 'memory:heatmap_ocorrencias'
})
# Renderizado com rampa singleband pseudocolor`;

const CODE_IMG = `import base64, tempfile, os
from qgis.core import QgsRasterLayer

# GeoMind :: imagem gerada por IA -> raster georreferenciado
b64 = geominde.generate_image(
    prompt="ortofoto aérea do vale do rio, zona urbana e lavouras",
    model="gemini-2.5-pro-image", size="1024x768")
path = os.path.join(tempfile.gettempdir(), "geominde.png")
with open(path, "wb") as f:
    f.write(base64.b64decode(b64))
rl = QgsRasterLayer(path, "ia_ortofoto_vale")
QgsProject.instance().addMapLayer(rl)`;

const CODE_RECOLOR = `from qgis.core import QgsRendererCategory, QgsCategorizedSymbolRenderer
from qgis.PyQt.QtGui import QColor

# GeoMind :: nova paleta categórica "Risco de alagamento"
cores = {'baixo': '#9bc53d', 'medio': '#f5a623', 'alto': '#e4572e'}
cats = [QgsRendererCategory(k, fill_symbol(QColor(v)), k)
        for k, v in cores.items()]
layer.setRenderer(QgsCategorizedSymbolRenderer('classe_risco', cats))
layer.triggerRepaint()`;

const CODE_STATS = `from collections import Counter
import processing

# GeoMind :: estatísticas de uso do solo por área
stats = processing.run("qgis:statisticsbycategories", {
    'INPUT': iface.activeLayer(),
    'VALUES_FIELD_NAME': 'area_km2',
    'CATEGORIES_FIELD_NAME': 'classe_uso',
    'OUTPUT': 'memory:stats_uso'
})
# GeoMind resumiu as categorias no painel →`;

const CODE_LABELS = `from qgis.core import QgsPalLayerSettings, QgsVectorLayerSimpleLabeling

# GeoMind :: rótulos automáticos com halo branco
s = QgsPalLayerSettings()
s.fieldName = 'nome'
s.format().setSize(10.5)
s.format().buffer().setEnabled(True)
layer.setLabeling(QgsVectorLayerSimpleLabeling(s))
layer.setLabelsEnabled(True)`;

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function generateReply(raw: string, model: ModelId): AiReply {
  const q = norm(raw);

  if (/(buffer|zona de influencia|faixa)/.test(q)) {
    return {
      text:
        "Criei uma zona de influência de 500 m ao longo da camada 'rios', dissolvida em um único polígono. A nova camada 'app_rios_500m' cruza 3 dos 5 municípios — útil para restrição de APP hídrica. Confira o halo azul no canvas; posso refazer com outra distância se precisar.",
      code: CODE_BUFFER,
      action: "buffer",
    };
  }
  if (/(ponto|amostra|coleta|aleator)/.test(q)) {
    return {
      text:
        "Distribuí 24 pontos de amostragem estratificados dentro do perímetro municipal, em EPSG:4674 (SIRGAS 2000). Cada ponto recebeu um ID e o status 'coleta_pendente'. A camada 'amostras_ia' já está pronta para exportar ao coletor de campo.",
      code: CODE_PONTOS,
      action: "points",
    };
  }
  if (/(heatmap|densidade|kernel|calor)/.test(q)) {
    return {
      text:
        "Rodei uma estimativa de densidade de kernel (raio 1.200 m, decaimento 2,5) sobre as ocorrências. O raster resultante está renderizado com rampa pseudocolor — os núcleos quentes se concentram no entorno do lago e ao longo da rodovia leste.",
      code: CODE_HEAT,
      action: "heat",
    };
  }
  if (/(imagem|imgem|gerar imagem|satelite|ortofoto|foto aerea)/.test(q)) {
    return {
      text:
        "Gerei uma ortofoto sintética do vale com o modelo de imagem e carrego como raster no projeto. Dica: em seguida, peça 'georreferenciar' para amarrar a imagem a 4 pontos de controle e alinhar ao SIRGAS 2000.",
      code: CODE_IMG,
      action: "image",
      image: IMG_AEREA,
    };
  }
  if (/(cor|simbologia|paleta|reclassificar cores|tema)/.test(q)) {
    return {
      text:
        "Troquei a simbologia dos municípios para a paleta categórica 'Risco de alagamento' (verde → âmbar → vermelho). O renderer foi atualizado via triggerRepaint() — note como a mancha vermelha acompanha a planície do rio.",
      code: CODE_RECOLOR,
      action: "recolor",
    };
  }
  if (/(uso do solo|estatistic|analis|area|resumo|relatorio)/.test(q)) {
    return {
      text:
        "Processei as categorias da camada 'uso_do_solo' e somei as áreas. A agropecuária domina com 41% do território; a área urbanizada cresceu 6,2% em relação ao levantamento anterior — posso gerar o gráfico e o relatório em PDF se quiser.",
      code: CODE_STATS,
      action: "stats",
      stats: [
        { label: "Agropecuária", value: 41, color: "#9bc53d" },
        { label: "Floresta", value: 27, color: "#2e6b4a" },
        { label: "Urbano", value: 14, color: "#e4572e" },
        { label: "Água", value: 9, color: "#2c7da0" },
        { label: "Outros", value: 9, color: "#f5a623" },
      ],
    };
  }
  if (/(rotulo|label|nome)/.test(q)) {
    return {
      text:
        "Ativei o rotulamento com o campo 'nome', corpo 10,5 pt e halo branco de 0,8 mm para legibilidade sobre qualquer fundo. Rótulos colidentes são ocultados automaticamente pelo engine PAL.",
      code: CODE_LABELS,
      action: "labels",
    };
  }
  if (/(limpar|resetar|desfazer|remover camadas)/.test(q)) {
    return {
      text:
        "Removi todas as camadas geradas nesta sessão (buffers, amostras, heatmap, rótulos, raster de IA) e restaurei a paleta original. O projeto base segue intocado.",
      action: "clear",
    };
  }
  if (/(epsg|sistema de coordenadas|crs|sirgas|utm)/.test(q)) {
    return {
      text:
        "Para o Brasil, o padrão oficial é o SIRGAS 2000 — EPSG:4674 em geográficas. Para medições de área e distância use a UTM da sua fuso (ex.: EPSG:31983, fuso 23S). O GeoMind reprojetaria on-the-fly com QgsCoordinateTransform antes de qualquer cálculo métrico.",
    };
  }
  if (/(ndvi|vegeta|indice)/.test(q)) {
    return {
      text:
        "NDVI = (NIR − Red) / (NIR + Red). No Sentinel-2: (B08 − B04) / (B08 + B04), valores de −1 a 1 — acima de 0,6 indica vegetação densa. Posso rodar a calculadora raster do QGIS na sua cena e estilizar com rampa vermelha→verde.",
    };
  }

  return {
    text:
      "Entendi sua pergunta sobre o projeto. Posso executar geoprocessamento direto nas camadas — tente comandos como 'crie um buffer de 500 m nos rios', 'distribua pontos de amostra', 'gere um heatmap', 'mude a simbologia' ou 'gere uma imagem de satélite'. Tudo roda como PyQGIS auditável, nunca como caixa-preta.",
  };
}

export const QUICK_COMMANDS = [
  "Buffer de 500 m nos rios",
  "Distribua pontos de amostra",
  "Gere um heatmap das ocorrências",
  "Análise de uso do solo",
  "Mude a simbologia para risco",
  "Gere uma imagem de satélite do vale",
];

export function modelMeta(model: ModelId): string {
  const m = MODELS.find((x) => x.id === model)!;
  const tok = 380 + Math.floor(Math.random() * 700);
  return `${m.nome} · ${m.latencia} · ${tok} tokens`;
}
