import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OPERATIONAL_STAGES } from '../data/cosechaData';
import { CheckCircle2, MapPin, ThermometerSnowflake } from 'lucide-react';

const STAGE_MEDIA = [
  {
    src: './src/assets/images/quito_family_table_1797003271393.jpg',
    alt: 'Hogar en Quito planificando su suscripción semanal de alimentos frescos',
  },
  {
    src: './src/assets/images/farmer_cotopaxi_portrait_1797003270452.jpg',
    alt: 'Pequeños agricultores de Cotopaxi en el acopio directo en finca',
  },
  {
    src: './src/assets/images/cold_chain_bodega_1797003271213.jpg',
    alt: 'Clasificación en bodega del sur de Quito con balanzas y cámara fría',
  },
  {
    src: './src/assets/images/basket_familiar_showcase_1797003269554.jpg',
    alt: 'Canasta agroecológica armada lista para entrega refrigerada en Quito',
  },
];

export const TraceabilityWalkthrough: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = OPERATIONAL_STAGES[activeIndex];
  const media = STAGE_MEDIA[activeIndex];

  return (
    <section id="trazabilidad" className="py-16 bg-[#F2F4F1]/60 border-b border-[#D8DFD5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm text-[#46574E]">02. Ingeniería del servicio y trazabilidad</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#14221C] tracking-tight [text-wrap:balance]">
              Ciclo operativo semanal de finca a puerta
            </h2>
            <p className="mt-3 text-base text-[#46574E] leading-relaxed">
              Cada canasta recorre un flujo sincronizado de 4 etapas entre Cotopaxi y nuestra bodega
              con cámara fría en el sur de Quito (150 m²), reduciendo la merma del ~15% tradicional
              al 4%.
            </p>
          </div>

          <div className="text-xs text-[#46574E] font-mono tabular-nums bg-white border border-[#D8DFD5] rounded-lg px-4 py-2.5 shrink-0">
            Capacidad instalada: 1,000 canastas/sem · 6 plazas IESS
          </div>
        </div>

        {/* Interactive 4-stage stepper */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {OPERATIONAL_STAGES.map((stage, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B45] ${
                  isActive
                    ? 'bg-[#14221C] text-white border-[#14221C]'
                    : 'bg-white text-[#14221C] border-[#D8DFD5] hover:border-[#9BAFA4]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className={isActive ? 'text-[#9ED6B7]' : 'text-[#1B6B45]'}>
                    Paso {stage.step}
                  </span>
                  <span className={isActive ? 'text-[#C6D1CB]' : 'text-[#64756B]'}>
                    {stage.dayLabel}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold leading-snug">{stage.title}</p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Panel with dynamic animated stage photography */}
        <div className="mt-6 bg-white border border-[#D8DFD5] rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#46574E]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1B6B45]" aria-hidden="true" />
                  {current.location}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <ThermometerSnowflake className="w-3.5 h-3.5 text-[#1B6B45]" aria-hidden="true" />
                  {current.temperature}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-semibold text-[#14221C]">
                {current.step}. {current.title}
              </h3>
              <p className="mt-3 text-base text-[#46574E] leading-relaxed">{current.summary}</p>

              <ul className="mt-5 space-y-2.5">
                {current.controls.map((control) => (
                  <li key={control} className="flex items-start gap-2.5 text-sm text-[#2D3B33]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#1B6B45] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{control}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E4E8E2] text-xs font-mono text-[#14221C] tabular-nums">
              Asignación unitaria en esta etapa: {current.costAllocation}
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-xl overflow-hidden border border-[#E4E8E2] bg-[#14221C] min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.img
                key={current.step}
                src={media.src}
                alt={media.alt}
                referrerPolicy="no-referrer"
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="w-full h-full lg:h-full object-cover"
              />
            </AnimatePresence>
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
              <span className="font-medium">{current.dayLabel}</span>
              <span className="font-mono text-white/90 tabular-nums">{current.temperature}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
