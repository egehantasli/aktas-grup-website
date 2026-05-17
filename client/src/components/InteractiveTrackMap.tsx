import { useState } from "react";
import { motion } from "framer-motion";

interface TrackZone {
  id: string;
  label: string;
  description: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

const zones: TrackZone[] = [
  {
    id: "cobblestone",
    label: "Arnavut Kaldırımı",
    description:
      "Doğal taş yüzeyde süspansiyon ve şasi yorgunluk testi. Titreşim frekansı ve rezonans analizi.",
    x: 60,
    y: 40,
    width: 120,
    height: 50,
    color: "#f59e0b",
  },
  {
    id: "highway",
    label: "Yüksek Hız Koridoru",
    description:
      "Düz asfalt yüzeyde 120+ km/h stabilite ve aerodinamik test bölgesi.",
    x: 220,
    y: 30,
    width: 180,
    height: 45,
    color: "#3b82f6",
  },
  {
    id: "braking",
    label: "Fren Test Alanı",
    description:
      "Islak ve kuru zeminde ABS/EBS performans ölçümü. Fren mesafesi ve termal analiz.",
    x: 440,
    y: 50,
    width: 130,
    height: 50,
    color: "#ef4444",
  },
  {
    id: "slope",
    label: "Eğimli Rampa",
    description:
      "%12 ve %18 eğim testleri. Tırmanma kapasitesi, şanzıman stres ve park freni validasyonu.",
    x: 600,
    y: 80,
    width: 100,
    height: 70,
    color: "#8b5cf6",
  },
  {
    id: "steel",
    label: "Çelik Plaka Seksiyonu",
    description:
      "Çelik plaka üzerinde gürültü (NVH) ve iç mekan konfor ölçümü.",
    x: 140,
    y: 130,
    width: 130,
    height: 45,
    color: "#64748b",
  },
  {
    id: "offroad",
    label: "Bozuk Yol Simülasyonu",
    description:
      "Gerçek saha koşullarını simüle eden çukurlu ve dalgalı yüzey. Mekanik dayanıklılık testi.",
    x: 340,
    y: 140,
    width: 150,
    height: 50,
    color: "#22c55e",
  },
];

export default function InteractiveTrackMap() {
  const [activeZone, setActiveZone] = useState<TrackZone | null>(null);

  return (
    <div className="relative w-full">
      {/* Track Label */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1">
            Pist Topolojisi
          </h3>
          <p className="text-slate-400 text-sm font-light">
            Etkileşimli harita — alan üzerine gelin
          </p>
        </div>
        <div className="text-xs font-mono text-primary/60 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded">
          TOPLAM: 1.4 km
        </div>
      </div>

      {/* SVG Track Map */}
      <div className="relative bg-[#060a12] border border-slate-800 rounded-2xl p-6 overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px]"></div>

        <svg
          viewBox="0 0 760 240"
          className="w-full h-auto relative z-10"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Track outline */}
          <path
            d="M 60 100 C 60 50, 120 30, 200 40 L 400 35 C 500 30, 600 50, 680 90 C 720 120, 700 170, 630 180 L 200 185 C 120 190, 60 160, 60 100 Z"
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2"
            strokeDasharray="8 4"
          />

          {/* Track surface */}
          <path
            d="M 60 100 C 60 50, 120 30, 200 40 L 400 35 C 500 30, 600 50, 680 90 C 720 120, 700 170, 630 180 L 200 185 C 120 190, 60 160, 60 100 Z"
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(100,116,139,0.3)"
            strokeWidth="1"
          />

          {/* Interactive zones */}
          {zones.map(zone => (
            <g key={zone.id}>
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.width}
                height={zone.height}
                rx={8}
                fill={
                  activeZone?.id === zone.id
                    ? `${zone.color}30`
                    : `${zone.color}10`
                }
                stroke={
                  activeZone?.id === zone.id ? zone.color : `${zone.color}40`
                }
                strokeWidth={activeZone?.id === zone.id ? 2 : 1}
                className="cursor-pointer transition-all duration-300"
                onMouseEnter={() => setActiveZone(zone)}
                onMouseLeave={() => setActiveZone(null)}
              />
              <text
                x={zone.x + zone.width / 2}
                y={zone.y + zone.height / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={
                  activeZone?.id === zone.id
                    ? zone.color
                    : "rgba(148,163,184,0.6)"
                }
                fontSize="10"
                fontWeight="600"
                fontFamily="monospace"
                className="pointer-events-none select-none"
              >
                {zone.label}
              </text>
            </g>
          ))}

          {/* Start/Finish */}
          <g>
            <rect x="35" y="85" width="4" height="30" fill="#ef4444" rx="2" />
            <text
              x="30"
              y="80"
              textAnchor="middle"
              fill="#ef4444"
              fontSize="7"
              fontFamily="monospace"
              fontWeight="bold"
            >
              S/F
            </text>
          </g>
        </svg>

        {/* Zone info tooltip */}
        {activeZone && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md border border-slate-700 rounded-xl p-5 z-20"
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: activeZone.color }}
              ></div>
              <h4 className="text-white font-bold">{activeZone.label}</h4>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed font-light">
              {activeZone.description}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
