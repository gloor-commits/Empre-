import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';

interface HeroSectionProps {
  onStartOrder: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartOrder }) => {
  const [comparisonMode, setComparisonMode] = useState<'justa' | 'tradicional'>('justa');

  const justaBreakdown = [
    { label: 'Pago directo al agricultor (Cotopaxi)', amount: 12.5, pct: 52.1, color: '#1B6B45' },
    { label: 'Logística refrigerada última milla', amount: 2.6, pct: 10.8, color: '#3F6A56' },
    { label: 'Empaque retornable / biodegradable', amount: 0.9, pct: 3.8, color: '#6E8C7D' },
    { label: 'Comisión pagos digitales (2.5%)', amount: 0.6, pct: 2.5, color: '#9BAFA4' },
    { label: 'Merma controlada en frío (4%)', amount: 0.5, pct: 2.1, color: '#C96A1B' },
    { label: 'Margen operativo sostenible', amount: 6.9, pct: 28.7, color: '#14221C' },
  ];

  const tradicionalBreakdown = [
    { label: 'Ingreso que recibe el pequeño agricultor', amount: 8.4, pct: 35.0, color: '#C96A1B' },
    { label: 'Acaparadores, transporte e intermediación', amount: 12.0, pct: 50.0, color: '#8A938E' },
    { label: 'Pérdida y merma por manejo sin frío (~15%)', amount: 3.6, pct: 15.0, color: '#B8332A' },
  ];

  const activeRows = comparisonMode === 'justa' ? justaBreakdown : tradicionalBreakdown;

  return (
    <section id="inicio" className="pt-10 pb-14 border-b border-[#D8DFD5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left editorial proposition */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm text-[#46574E] mb-4">
                Comercio agroecológico directo · Cotopaxi hacia Quito · IVA 0%
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#14221C] leading-[1.1] [text-wrap:balance] max-w-xl">
                Del campo de Cotopaxi a tu mesa en Quito, sin intermediarios
              </h1>
              <p className="mt-5 text-base sm:text-lg text-[#46574E] leading-relaxed max-w-xl">
                Suscripción semanal de canastas con 8 a 10 productos agroecológicos frescos por{' '}
                <span className="font-semibold text-[#14221C] tabular-nums">USD 24.00</span>.
                Acortamos la cadena comercial para elevar el ingreso de 150 familias rurales del
                35% al 52% del precio final.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartOrder}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#1B6B45] hover:bg-[#155436] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B45]"
                >
                  <span>Configurar mi canasta</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href="#simulador"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#14221C] bg-white border border-[#D8DFD5] hover:bg-[#F2F4F1] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Simulador del tribunal</span>
                  <ArrowDownRight className="w-4 h-4 text-[#46574E]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Interactive Price Transparency Module */}
            <div className="mt-8 bg-white border border-[#D8DFD5] rounded-xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#E4E8E2]">
                <div>
                  <h2 className="text-sm font-semibold text-[#14221C]">
                    ¿A dónde van tus USD 24.00?
                  </h2>
                  <p className="text-xs text-[#46574E]">Comparativa verificable por canasta</p>
                </div>

                <div
                  role="tablist"
                  aria-label="Comparar modelo de distribución"
                  className="flex items-center p-1 bg-[#F2F4F1] rounded-lg border border-[#E4E8E2]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={comparisonMode === 'justa'}
                    onClick={() => setComparisonMode('justa')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      comparisonMode === 'justa'
                        ? 'bg-white text-[#14221C] shadow-xs'
                        : 'text-[#46574E] hover:text-[#14221C]'
                    }`}
                  >
                    Cosecha Justa (52%)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={comparisonMode === 'tradicional'}
                    onClick={() => setComparisonMode('tradicional')}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      comparisonMode === 'tradicional'
                        ? 'bg-white text-[#14221C] shadow-xs'
                        : 'text-[#46574E] hover:text-[#14221C]'
                    }`}
                  >
                    Tradicional (35%)
                  </button>
                </div>
              </div>

              <div className="mt-3.5 h-3 w-full rounded-full overflow-hidden flex bg-[#F2F4F1]">
                {activeRows.map((row) => (
                  <div
                    key={row.label}
                    style={{ width: `${row.pct}%`, backgroundColor: row.color }}
                    title={`${row.label}: $${row.amount.toFixed(2)} (${row.pct.toFixed(1)}%)`}
                  />
                ))}
              </div>

              <ul className="mt-3.5 space-y-1.5">
                {activeRows.map((row) => (
                  <li
                    key={row.label}
                    className="flex items-center justify-between gap-3 text-xs py-0.5"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="w-2 h-2 rounded-xs shrink-0"
                        style={{ backgroundColor: row.color }}
                        aria-hidden="true"
                      />
                      <span className="text-[#2D3B33] truncate">{row.label}</span>
                    </div>
                    <span className="font-mono tabular-nums text-[#14221C] shrink-0">
                      ${row.amount.toFixed(2)} ({row.pct.toFixed(0)}%)
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Editorial Photography Visual Anchor */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#D8DFD5] bg-gradient-to-br from-[#1B6B45]/25 to-[#14221C] min-h-[340px]">
            <motion.img
              src="./src/assets/images/hero_cotopaxi_harvest_1797003269616.jpg"
              alt="Terrazas agroecológicas de Cotopaxi al amanecer con cultivo de brócoli y zanahorias"
              referrerPolicy="no-referrer"
              initial={{ scale: 1.04 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full lg:h-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-5 left-5 right-5 text-white flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs text-[#9ED6B7]">
                  Parroquias de origen · Latacunga, Pujilí y Saquisilí
                </p>
                <p className="mt-1 font-display text-xl font-semibold">
                  Cosecha directa en 48 horas
                </p>
              </div>
              <p className="font-mono text-xs text-white/90 tabular-nums">
                +$4.10 extra por canasta al campo
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#D8DFD5] rounded-xl p-5">
            <p className="text-xs text-[#46574E]">Familias productoras vinculadas</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#14221C] tabular-nums">
              150 familias
            </p>
            <p className="mt-1 text-xs text-[#64756B]">Latacunga, Pujilí y Saquisilí</p>
          </div>
          <div className="bg-white border border-[#D8DFD5] rounded-xl p-5">
            <p className="text-xs text-[#46574E]">Incremento de ingreso rural (Año 3)</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#1B6B45] tabular-nums">
              +$131,200/año
            </p>
            <p className="mt-1 text-xs text-[#64756B]">De USD 300 a USD 373/mes por finca</p>
          </div>
          <div className="bg-white border border-[#D8DFD5] rounded-xl p-5">
            <p className="text-xs text-[#46574E]">Viabilidad financiera (TMAR 14.38%)</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#14221C] tabular-nums">
              VAN $140,688
            </p>
            <p className="mt-1 text-xs text-[#64756B]">TIR 45.0% · B/C 2.32 · PRI 2.62 años</p>
          </div>
          <div className="bg-white border border-[#D8DFD5] rounded-xl p-5">
            <p className="text-xs text-[#46574E]">Punto de equilibrio operativo</p>
            <p className="mt-1.5 font-mono text-2xl font-semibold text-[#14221C] tabular-nums">
              14,188 canastas
            </p>
            <p className="mt-1 text-xs text-[#64756B]">28% de capacidad instalada (~284/sem)</p>
          </div>
        </div>
      </div>
    </section>
  );
};
