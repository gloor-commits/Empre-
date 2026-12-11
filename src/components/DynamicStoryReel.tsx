import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Maximize2,
  Minimize2,
} from 'lucide-react';

interface StoryScene {
  id: string;
  chapter: string;
  title: string;
  caption: string;
  metricLabel: string;
  metricValue: string;
  location: string;
  imageSrc: string;
  imageAlt: string;
  panFrom: { scale: number; x: string; y: string };
  panTo: { scale: number; x: string; y: string };
}

const STORY_SCENES: StoryScene[] = [
  {
    id: 'origen',
    chapter: '01 · Origen Agroecológico',
    title: 'Terrazas de Cotopaxi al amanecer',
    caption:
      '150 familias agricultoras de Latacunga, Pujilí y Saquisilí cultivan hortalizas, tubérculos y granos andinos sin fungicidas sintéticos.',
    metricLabel: 'Altitud de cultivo',
    metricValue: '2,760 – 3,180 msnm',
    location: 'Cotopaxi, Ecuador',
    imageSrc: './src/assets/images/hero_cotopaxi_harvest_1797003269616.jpg',
    imageAlt: 'Terrazas agroecológicas en Cotopaxi al amanecer con el volcán nevado al fondo',
    panFrom: { scale: 1.02, x: '0%', y: '0%' },
    panTo: { scale: 1.1, x: '-2%', y: '-1%' },
  },
  {
    id: 'equidad',
    chapter: '02 · Comercio Justo',
    title: 'Del 35% tradicional al 52% directo en finca',
    caption:
      'Eliminamos cadenas largas de intermediación. Cada canasta de $24.00 transfiere $12.50 directos al productor (+24.3% ingreso mensual al Año 3).',
    metricLabel: 'Ingreso adicional Año 3',
    metricValue: '+$131,200 / año al campo',
    location: 'Convenios EPS · Cotopaxi',
    imageSrc: './src/assets/images/farmer_cotopaxi_portrait_1797003270452.jpg',
    imageAlt: 'Agricultores de Cotopaxi sosteniendo jabas de vegetales recién cosechados',
    panFrom: { scale: 1.08, x: '1.5%', y: '0%' },
    panTo: { scale: 1.01, x: '-1.5%', y: '-1%' },
  },
  {
    id: 'cadena-frio',
    chapter: '03 · Logística y Frío',
    title: 'Clasificación a 4 °C y merma reducida al 4%',
    caption:
      'Recolección los martes en furgón refrigerado hacia nuestra bodega de 150 m² en el sur de Quito con control sanitario ARCSA.',
    metricLabel: 'Capacidad instalada',
    metricValue: '1,000 canastas / semana',
    location: 'Bodega Sur · Eje Panamericana',
    imageSrc: './src/assets/images/cold_chain_bodega_1797003271213.jpg',
    imageAlt: 'Centro de acopio y clasificación con balanzas digitales y furgón refrigerado',
    panFrom: { scale: 1.02, x: '-1.5%', y: '0%' },
    panTo: { scale: 1.09, x: '1.5%', y: '0%' },
  },
  {
    id: 'canasta',
    chapter: '04 · Producto Trazable',
    title: '8 a 10 productos frescos por USD 24.00',
    caption:
      'Papa chola, brócoli, zanahoria, cebolla paiteña, tomate, mora andina y quinua lavada. Alimentos naturales gravados con IVA 0%.',
    metricLabel: 'Margen de contribución',
    metricValue: '$6.90 / canasta (28.75%)',
    location: 'Lote semanal clasificado',
    imageSrc: './src/assets/images/basket_familiar_showcase_1797003269554.jpg',
    imageAlt: 'Canasta agroecológica con papas, brócoli, zanahorias, moras y quinua',
    panFrom: { scale: 1.07, x: '0%', y: '1.5%' },
    panTo: { scale: 1.01, x: '0%', y: '-1.5%' },
  },
  {
    id: 'hogar',
    chapter: '05 · Mesa en Quito',
    title: 'Entrega programada jueves y viernes en puerta',
    caption:
      'Suscripción semanal sin fricción para hogares urbanos de Quito: frescura recién cosechada en menos de 72 horas desde la finca.',
    metricLabel: 'Viabilidad del proyecto',
    metricValue: 'VAN $140,688 · TIR 45.0%',
    location: '150,000 hogares meta en Quito',
    imageSrc: './src/assets/images/quito_family_table_1797003271393.jpg',
    imageAlt: 'Mesa familiar iluminada en Quito con canasta de vegetales frescos frente a los Andes',
    panFrom: { scale: 1.02, x: '1%', y: '1%' },
    panTo: { scale: 1.09, x: '-1.5%', y: '-1%' },
  },
];

const SCENE_DURATION_SEC = 5.5;
const TOTAL_DURATION_SEC = STORY_SCENES.length * SCENE_DURATION_SEC;

export const DynamicStoryReel: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    let lastTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const dt = ((now - lastTime) / 1000) * speed;
      lastTime = now;
      setElapsedSec((prev) => (prev + dt) % TOTAL_DURATION_SEC);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, speed]);

  const activeIndex = Math.min(
    STORY_SCENES.length - 1,
    Math.floor(elapsedSec / SCENE_DURATION_SEC)
  );
  const scene = STORY_SCENES[activeIndex];
  const overallPct = (elapsedSec / TOTAL_DURATION_SEC) * 100;

  const jumpToScene = (index: number) => {
    const safeIdx = ((index % STORY_SCENES.length) + STORY_SCENES.length) % STORY_SCENES.length;
    setElapsedSec(safeIdx * SCENE_DURATION_SEC + 0.01);
  };

  const formatTime = (sec: number) => {
    const s = Math.floor(sec);
    return `0:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section
      aria-label="Video documental interactivo de Cosecha Justa"
      className="py-14 bg-[#14221C] text-[#FAF9F6] border-b border-[#263830]"
    >
      <div className={`${expanded ? 'max-w-7xl' : 'max-w-6xl'} mx-auto px-6 transition-all`}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-sm text-[#9ED6B7]">Recorrido audiovisual del emprendimiento</p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight [text-wrap:balance]">
              Del páramo de Cotopaxi a los hogares de Quito en 30 segundos
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#C6D1CB]">
            <span>
              Escena {activeIndex + 1} de {STORY_SCENES.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {formatTime(elapsedSec)} / {formatTime(TOTAL_DURATION_SEC)}
            </span>
          </div>
        </div>

        {/* Video Cinema Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0C1511] shadow-xl">
          <div className={`relative w-full ${expanded ? 'aspect-[21/9]' : 'aspect-[16/9] max-h-[540px]'} overflow-hidden`}>
            {/* Fallback gradient beneath image */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#1B6B45]/40 via-[#14221C] to-[#0C1511]"
              aria-hidden="true"
            />

            <AnimatePresence mode="sync">
              <motion.div
                key={scene.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <motion.img
                  src={scene.imageSrc}
                  alt={scene.imageAlt}
                  referrerPolicy="no-referrer"
                  initial={scene.panFrom}
                  animate={isPlaying ? scene.panTo : scene.panFrom}
                  transition={{
                    duration: SCENE_DURATION_SEC / speed,
                    ease: 'linear',
                  }}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            {/* Measured contrast scrim for 4.5:1+ legibility */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 pointer-events-none"
              aria-hidden="true"
            />

            {/* Top frame metadata (quiet unboxed text) */}
            <div className="absolute top-4 left-5 right-5 flex items-center justify-between gap-4 text-xs text-white/85">
              <span className="font-medium tracking-wide">{scene.chapter}</span>
              <span className="font-mono tabular-nums">{scene.location}</span>
            </div>

            {/* Bottom editorial subtitle & impact metric overlay */}
            <div className="absolute bottom-5 left-5 right-5 flex flex-col md:flex-row md:items-end justify-between gap-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-2xl"
                >
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]">
                    {scene.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-white/90 leading-relaxed">
                    {scene.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="bg-black/55 backdrop-blur-sm border border-white/15 rounded-xl px-4 py-3 shrink-0">
                <p className="text-[11px] text-[#9ED6B7]">{scene.metricLabel}</p>
                <p className="mt-0.5 font-mono text-sm sm:text-base font-semibold text-white tabular-nums">
                  {scene.metricValue}
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Video Scrubber & Control Bar */}
          <div className="bg-[#0F1A15] border-t border-white/10 px-4 sm:px-6 py-3.5 space-y-3">
            {/* Clickable progress timeline */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Línea de tiempo del recorrido audiovisual"
              aria-valuemin={0}
              aria-valuemax={Math.round(TOTAL_DURATION_SEC)}
              aria-valuenow={Math.round(elapsedSec)}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                setElapsedSec(ratio * TOTAL_DURATION_SEC);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') jumpToScene(activeIndex + 1);
                if (e.key === 'ArrowLeft') jumpToScene(activeIndex - 1);
                if (e.key === ' ') {
                  e.preventDefault();
                  setIsPlaying((p) => !p);
                }
              }}
              className="w-full h-2 bg-white/15 rounded-full overflow-hidden cursor-pointer relative"
            >
              <div
                className="h-full bg-[#3BA772] transition-[width] duration-75"
                style={{ width: `${overallPct}%` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {/* Transport controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => jumpToScene(activeIndex - 1)}
                  aria-label="Escena anterior"
                  className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                  <SkipBack className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-[#14221C] bg-[#9ED6B7] hover:bg-[#B8E3CB] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pausar</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reproducir</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => jumpToScene(activeIndex + 1)}
                  aria-label="Siguiente escena"
                  className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>

              {/* Chapter selector buttons */}
              <div className="hidden lg:flex items-center gap-1.5">
                {STORY_SCENES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => jumpToScene(idx)}
                    className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      idx === activeIndex
                        ? 'bg-white/20 text-white font-medium'
                        : 'text-white/65 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {idx + 1}. {s.id === 'cadena-frio' ? 'Frío' : s.id.charAt(0).toUpperCase() + s.id.slice(1)}
                  </button>
                ))}
              </div>

              {/* Speed & Expand */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
                  className="px-2.5 py-1.5 text-xs font-mono text-white/85 bg-white/10 hover:bg-white/20 rounded-lg transition-colors cursor-pointer tabular-nums"
                >
                  {speed}x
                </button>
                <button
                  type="button"
                  onClick={() => setExpanded((e) => !e)}
                  aria-label={expanded ? 'Contraer reproductor' : 'Ampliar reproductor'}
                  className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                >
                  {expanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
