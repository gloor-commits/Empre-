import React, { useState } from 'react';
import { Check, MapPin, Plus, RefreshCw, Minus } from 'lucide-react';
import {
  BASKET_PLANS,
  BasketPlan,
  DELIVERY_WINDOWS,
  PRODUCE_CATALOG,
  ProduceItem,
  QUITO_ZONES,
} from '../data/cosechaData';

export interface ConfiguredSubscription {
  id: string;
  plan: BasketPlan;
  frequency: 'Semanal' | 'Quincenal';
  commitment: 'Trimestral precio fijo' | 'Flexible semanal';
  zone: string;
  window: string;
  selectedItems: ProduceItem[];
  quantity: number;
}

interface BasketConfiguratorProps {
  onAddSubscription: (config: ConfiguredSubscription) => void;
}

const PLAN_IMAGES: Record<BasketPlan['id'], { src: string; alt: string }> = {
  pareja: {
    src: './src/assets/images/andean_produce_macro_1797003272977.jpg',
    alt: 'Cultivos andinos seleccionados sobre piedra volcánica y lino natural',
  },
  familiar: {
    src: './src/assets/images/basket_familiar_showcase_1797003269554.jpg',
    alt: 'Canasta Familiar Base de madera con vegetales frescos, mora andina y quinua',
  },
  corporativa: {
    src: './src/assets/images/quito_family_table_1797003271393.jpg',
    alt: 'Canasta Extendida servida en mesa iluminada frente a las montañas de Quito',
  },
};

const CATEGORIES: Array<'Todos' | ProduceItem['category']> = [
  'Todos',
  'Tubérculos y Raíces',
  'Hortalizas',
  'Granos Andinos',
  'Frutas de Altura',
];

function ProduceBotanicalGlyph({ accentHex }: { accentHex: string }) {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#F2F4F1" />
      <path
        d="M20 9C15.5 12.2 12 17.5 12 22.8C12 27.3 15.6 31 20 31C24.4 31 28 27.3 28 22.8C28 17.5 24.5 12.2 20 9Z"
        fill={accentHex}
        fillOpacity="0.18"
        stroke={accentHex}
        strokeWidth="1.6"
      />
      <path
        d="M20 13V28M20 20L24 17M20 23L16 20"
        stroke={accentHex}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export const BasketConfigurator: React.FC<BasketConfiguratorProps> = ({ onAddSubscription }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<BasketPlan['id']>('familiar');
  const [frequency, setFrequency] = useState<'Semanal' | 'Quincenal'>('Semanal');
  const [commitment, setCommitment] = useState<'Trimestral precio fijo' | 'Flexible semanal'>(
    'Trimestral precio fijo'
  );
  const [zone, setZone] = useState(QUITO_ZONES[0]);
  const [window, setWindow] = useState(DELIVERY_WINDOWS[0]);
  const [categoryFilter, setCategoryFilter] = useState<'Todos' | ProduceItem['category']>('Todos');
  const [quantity, setQuantity] = useState(1);

  const selectedPlan = BASKET_PLANS.find((p) => p.id === selectedPlanId) ?? BASKET_PLANS[1];

  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    PRODUCE_CATALOG.filter((item) => item.defaultInBase)
      .slice(0, 9)
      .map((item) => item.id)
  );

  const handlePlanChange = (plan: BasketPlan) => {
    setSelectedPlanId(plan.id);
    setSelectedIds((prev) => {
      if (prev.length > plan.productCount) {
        return prev.slice(0, plan.productCount);
      }
      if (prev.length < plan.productCount) {
        const missing = PRODUCE_CATALOG.filter((i) => !prev.includes(i.id))
          .slice(0, plan.productCount - prev.length)
          .map((i) => i.id);
        return [...prev, ...missing];
      }
      return prev;
    });
  };

  const toggleProduceItem = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 3) return prev;
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= selectedPlan.productCount) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const resetToSeasonDefault = () => {
    setSelectedIds(PRODUCE_CATALOG.slice(0, selectedPlan.productCount).map((i) => i.id));
  };

  const filteredProduce =
    categoryFilter === 'Todos'
      ? PRODUCE_CATALOG
      : PRODUCE_CATALOG.filter((p) => p.category === categoryFilter);

  const selectedItems = PRODUCE_CATALOG.filter((p) => selectedIds.includes(p.id));
  const totalWeekly = selectedPlan.price * quantity;
  const totalFarmerDirect = selectedPlan.farmerPayment * quantity;

  const handleSubmitConfig = () => {
    onAddSubscription({
      id: `${selectedPlan.id}-${Date.now()}`,
      plan: selectedPlan,
      frequency,
      commitment,
      zone,
      window,
      selectedItems,
      quantity,
    });
  };

  return (
    <section id="canasta" className="py-16 border-b border-[#D8DFD5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-sm text-[#46574E]">01. Experiencia del cliente en Quito</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#14221C] tracking-tight [text-wrap:balance]">
            Arma y simula tu suscripción semanal
          </h2>
          <p className="mt-3 text-base text-[#46574E] leading-relaxed">
            Selecciona el formato de canasta dentro del rango de precio validado ($20 a $28),
            personaliza los cultivos agroecológicos de esta semana y programa tu entrega en Quito.
          </p>
        </div>

        {/* Step 1: 3-column visual basket plan cards */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {BASKET_PLANS.map((plan) => {
            const active = plan.id === selectedPlanId;
            const media = PLAN_IMAGES[plan.id];
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => handlePlanChange(plan)}
                className={`group text-left rounded-xl overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B45] ${
                  active
                    ? 'bg-white border-[#1B6B45] ring-1 ring-[#1B6B45] shadow-sm'
                    : 'bg-white border-[#D8DFD5] hover:shadow-sm'
                }`}
              >
                <div className="relative w-full aspect-[4/3] bg-[#F2F4F1] overflow-hidden">
                  <img
                    src={media.src}
                    alt={media.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 text-xs text-[#46574E]">
                      <span>{plan.audience}</span>
                      {plan.isBaseModel && (
                        <span className="font-medium text-[#1B6B45]">Modelo base</span>
                      )}
                    </div>
                    <div className="mt-1.5 flex items-baseline justify-between gap-3">
                      <h3 className="text-base font-semibold text-[#14221C]">{plan.name}</h3>
                      <span className="font-mono text-lg font-semibold text-[#14221C] tabular-nums">
                        ${plan.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-[#46574E] leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E4E8E2] flex items-center justify-between text-xs text-[#46574E] font-mono tabular-nums">
                    <span>
                      {plan.productCount} productos · ~{plan.approxWeightKg} kg
                    </span>
                    <span className="text-[#1B6B45]">
                      Agricultor: ${plan.farmerPayment.toFixed(2)}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Step 2: Produce Customizer + Sticky Summary Module */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cotopaxi Seasonal Catalog */}
          <div className="lg:col-span-8 bg-white border border-[#D8DFD5] rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E4E8E2]">
              <div>
                <h3 className="text-base font-semibold text-[#14221C]">
                  Cultivos de esta semana en Cotopaxi ({selectedIds.length} /{' '}
                  {selectedPlan.productCount} seleccionados)
                </h3>
                <p className="text-xs text-[#46574E] mt-0.5">
                  Haz clic en cualquier producto para incluirlo o reemplazarlo en tu canasta.
                </p>
              </div>
              <button
                type="button"
                onClick={resetToSeasonDefault}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#46574E] bg-[#F2F4F1] hover:text-[#14221C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Selección de temporada</span>
              </button>
            </div>

            {/* Category filter tabs */}
            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const isActive = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#14221C] text-white'
                        : 'bg-[#F2F4F1] text-[#46574E] hover:text-[#14221C]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Product grid */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredProduce.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleProduceItem(item.id)}
                    className={`text-left p-3.5 rounded-lg border transition-colors flex items-start gap-3.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B45] ${
                      isSelected
                        ? 'bg-[#1B6B45]/[0.04] border-[#1B6B45]'
                        : 'bg-white border-[#E4E8E2] hover:border-[#B7C3B4]'
                    }`}
                  >
                    <ProduceBotanicalGlyph accentHex={item.accentHex} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold text-[#14221C] leading-snug">
                          {item.name}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                            isSelected
                              ? 'bg-[#1B6B45] text-white'
                              : 'border border-[#D8DFD5] text-[#64756B]'
                          }`}
                          aria-hidden="true"
                        >
                          {isSelected ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
                          )}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#46574E] font-mono tabular-nums">
                        {item.weightLabel} · {item.parish} ({item.altitude})
                      </p>
                      <p className="mt-1 text-xs text-[#64756B] truncate">{item.association}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Contiguous Purchase / Subscription Module */}
          <div className="lg:col-span-4 bg-white border border-[#D8DFD5] rounded-xl p-6 lg:sticky lg:top-24">
            <h3 className="text-base font-semibold text-[#14221C]">Resumen de suscripción</h3>
            <p className="text-xs text-[#46574E] mt-0.5">
              {selectedPlan.name} · {selectedItems.length} productos frescos
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#46574E] mb-1.5">
                  Frecuencia de entrega
                </label>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2F4F1] rounded-lg">
                  {(['Semanal', 'Quincenal'] as const).map((freq) => (
                    <button
                      key={freq}
                      type="button"
                      onClick={() => setFrequency(freq)}
                      className={`py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        frequency === freq
                          ? 'bg-white text-[#14221C] shadow-xs'
                          : 'text-[#46574E] hover:text-[#14221C]'
                      }`}
                    >
                      {freq}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#46574E] mb-1.5">
                  Modalidad de precio
                </label>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F2F4F1] rounded-lg">
                  {(['Trimestral precio fijo', 'Flexible semanal'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setCommitment(mode)}
                      className={`py-2 px-2 text-xs font-medium rounded-md transition-colors truncate cursor-pointer ${
                        commitment === mode
                          ? 'bg-white text-[#14221C] shadow-xs'
                          : 'text-[#46574E] hover:text-[#14221C]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="quito-zone"
                  className="block text-xs font-medium text-[#46574E] mb-1.5"
                >
                  Sector de entrega en Quito
                </label>
                <select
                  id="quito-zone"
                  value={zone}
                  onChange={(e) => setZone(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm text-[#14221C] bg-[#FAF9F6] border border-[#D8DFD5] rounded-lg focus:outline-none focus:border-[#1B6B45]"
                >
                  {QUITO_ZONES.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="delivery-window"
                  className="block text-xs font-medium text-[#46574E] mb-1.5"
                >
                  Ventana horaria refrigerada
                </label>
                <select
                  id="delivery-window"
                  value={window}
                  onChange={(e) => setWindow(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm text-[#14221C] bg-[#FAF9F6] border border-[#D8DFD5] rounded-lg focus:outline-none focus:border-[#1B6B45]"
                >
                  {DELIVERY_WINDOWS.map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-medium text-[#46574E]">Cantidad de canastas</span>
                <div className="inline-flex items-center border border-[#D8DFD5] rounded-lg bg-[#FAF9F6]">
                  <button
                    type="button"
                    aria-label="Disminuir cantidad"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2 text-[#46574E] hover:text-[#14221C] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 font-mono text-sm font-semibold text-[#14221C] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Aumentar cantidad"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="p-2 text-[#46574E] hover:text-[#14221C] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#E4E8E2] space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#46574E]">Pago directo a Cotopaxi</span>
                <span className="font-mono font-semibold text-[#1B6B45] tabular-nums">
                  ${totalFarmerDirect.toFixed(2)} (52%)
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#46574E]">Impuesto (IVA alimentos naturales)</span>
                <span className="font-mono text-[#14221C] tabular-nums">$0.00 (0%)</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#E4E8E2]">
                <span className="font-semibold text-[#14221C]">Total por entrega</span>
                <span className="font-mono text-xl font-semibold text-[#14221C] tabular-nums">
                  ${totalWeekly.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSubmitConfig}
              className="mt-5 w-full py-3 px-4 text-sm font-semibold text-white bg-[#1B6B45] hover:bg-[#155436] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6B45]"
            >
              Continuar a reserva de suscripción
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#64756B]">
              <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Entrega en puerta incluida · Sin costos ocultos</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
