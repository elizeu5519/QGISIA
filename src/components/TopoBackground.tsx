/** Camadas ambiente: curvas de nível em deriva lenta + graticulado. */
export default function TopoBackground() {
  const lines = [
    "M-60,120 C180,40 380,210 640,130 S1050,60 1240,150",
    "M-60,220 C200,140 420,300 660,220 S1060,150 1240,250",
    "M-60,330 C160,260 400,400 650,320 S1040,250 1240,360",
    "M-60,450 C220,370 430,510 670,430 S1050,360 1240,470",
    "M-60,570 C190,500 410,620 660,540 S1050,470 1240,580",
    "M-60,690 C210,610 430,730 670,650 S1060,580 1240,700",
    "M-60,810 C180,740 400,850 650,770 S1040,700 1240,820",
  ];
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <svg
        className="animate-drift absolute -inset-[6%] h-[112%] w-[112%]"
        viewBox="0 0 1180 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {lines.map((d, i) => (
          <path
            key={i}
            d={d}
            stroke={i % 3 === 0 ? "rgba(155,197,61,0.14)" : "rgba(200,212,191,0.08)"}
            strokeWidth={i % 3 === 0 ? 1.4 : 1}
          />
        ))}
        {/* índices fechadas */}
        <ellipse cx="920" cy="240" rx="150" ry="80" stroke="rgba(155,197,61,0.1)" strokeWidth="1.2" />
        <ellipse cx="920" cy="240" rx="95" ry="48" stroke="rgba(155,197,61,0.09)" strokeWidth="1" />
        <ellipse cx="920" cy="240" rx="45" ry="22" stroke="rgba(155,197,61,0.08)" strokeWidth="1" />
        <ellipse cx="200" cy="700" rx="170" ry="90" stroke="rgba(44,125,160,0.12)" strokeWidth="1.2" />
        <ellipse cx="200" cy="700" rx="105" ry="52" stroke="rgba(44,125,160,0.1)" strokeWidth="1" />
      </svg>
      {/* graticulado */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(242,245,236,0.7) 1px, transparent 1px), linear-gradient(90deg, rgba(242,245,236,0.7) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-ink to-transparent" />
    </div>
  );
}
