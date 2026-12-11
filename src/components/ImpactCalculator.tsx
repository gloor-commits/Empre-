import React, { useState } from 'react';
import { MACRO_BENCHMARKS } from '../data/cosechaData';

export const ImpactCalculator: React.FC = () => {
  const [weeklyBaskets, setWeeklyBaskets] = useState(640);
  const [currentWeeklySpend, setCurrentWeeklySpend] = useState(29);
  const [weeksPerYear, setWeeksPerYear] = useState(50);

  const annualBaskets = weeklyBaskets * weeksPerYear;
  const extraPerBasketToFarmer = 4.1;
  const totalExtraRuralAnnual = annualBaskets * extraPerBasketToFarmer;
  const monthlyExtraPerFamily = totalExtraRuralAnnual / 150 / 12;
  const projectedMonthlyIncome = 300 + monthlyExtraPerFamily;
  const incomeGrowthPct = ((projectedMonthlyIncome - 300) / 300) * 100;

  const weeklySavings = Math.max(0, currentWeeklySpend - 24);
  const annualHouseholdSavings = weeklySavings * weeksPerYear;
  const hoursSavedYear = Math.round(weeksPerYear * 1.25);

  const progressFactor = Math.min(1.2, annualBaskets / 32000);
  const projectedPovertyRate = Math.max(
    26.5,
    MACRO_BENCHMARKS.ruralPovertyIncome - 7.6 * progressFactor
  );

  const stageLabel =
    weeklyBaskets <= 150
      ? 'Piloto inicial (100–150/sem)'
      : weeklyBaskets <= 350
      ? 'Año 1 proyectado (320/sem)'
      : weeklyBaskets <= 520
      ? 'Año 2 proyectado (480/sem)'
      : weeklyBaskets <= 700
      ? 'Año 3 proyectado (640/sem)'
      : 'Escalamiento Año 4–5 (760–860/sem)';

  return (
    <section id="calculadora" className="py-16 border-b border-[#D8DFD5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <p className="text-sm text-[#46574E]">03. Calculadora de impacto compartido (LB / LC)</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#14221C] tracking-tight [text-wrap:balance]">
            Mide el retorno para tu hogar y para Cotopaxi
          </h2>
          <p className="mt-3 text-base text-[#46574E] leading-relaxed">
            Ajusta el volumen operativo semanal y el gasto actual de un hogar en Quito para
            calcular en tiempo real el ahorro familiar y la transferencia directa hacia las 150
            familias agricultoras bajo la metodología Diferencia en Diferencias (DiD).
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Controls + Human Context Portrait */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl overflow-hidden border border-[#D8DFD5] bg-[#14221C] relative aspect-[16/10]">
              <img
                src="./src/assets/images/farmer_cotopaxi_portrait_1797003270452.jpg"
                alt="Familias productoras de Cotopaxi beneficiarias directas de Cosecha Justa"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-3.5 left-4 right-4 text-white">
                <p className="text-xs text-[#9ED6B7]">150 familias socias · 60 grupo de control</p>
                <p className="text-sm font-semibold mt-0.5">
                  Evaluación de impacto Diferencia en Diferencias (DiD)
                </p>
              </div>
            </div>

            <div className="bg-white border border-[#D8DFD5] rounded-xl p-6 space-y-6">
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <label htmlFor="calc-baskets" className="text-sm font-semibold text-[#14221C]">
                    Escala operativa semanal
                  </label>
                  <span className="font-mono text-base font-semibold text-[#1B6B45] tabular-nums">
                    {weeklyBaskets} canastas/sem
                  </span>
                </div>
                <input
                  id="calc-baskets"
                  type="range"
                  min={100}
                  max={1000}
                  step={20}
                  value={weeklyBaskets}
                  onChange={(e) => setWeeklyBaskets(Number(e.target.value))}
                  className="w-full cj-slider"
                />
                <div className="mt-1.5 flex items-center justify-between text-xs text-[#64756B]">
                  <span>100 (Piloto)</span>
                  <span className="font-medium text-[#14221C]">{stageLabel}</span>
                  <span>1,000 (Cap. máx.)</span>
                </div>
              </div>

              <div>
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <label htmlFor="calc-spend" className="text-sm font-semibold text-[#14221C]">
                    Gasto semanal actual del hogar en frescos
                  </label>
                  <span className="font-mono text-base font-semibold text-[#14221C] tabular-nums">
                    ${currentWeeklySpend.toFixed(2)}/sem
                  </span>
                </div>
                <input
                  id="calc-spend"
                  type="range"
                  min={20}
                  max={45}
                  step={1}
                  value={currentWeeklySpend}
                  onChange={(e) => setCurrentWeeklySpend(Number(e.target.value))}
                  className="w-full cj-slider"
                />
                <div className="mt-1.5 flex items-center justify-between text-xs text-[#64756B]">
                  <span>$20 (Feria local)</span>
                  <span>Comparado vs $24.00</span>
                  <span>$45 (Supermercado)</span>
                </div>
              </div>

              <div>
                <span className="block text-sm font-semibold text-[#14221C] mb-2">
                  Semanas de operación al año
                </span>
                <div className="grid grid-cols-3 gap-2 p-1 bg-[#F2F4F1] rounded-lg">
                  {[25, 40, 50].map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWeeksPerYear(w)}
                      className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                        weeksPerYear === w
                          ? 'bg-white text-[#14221C] shadow-xs'
                          : 'text-[#46574E] hover:text-[#14221C]'
                      }`}
                    >
                      {w} semanas
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Results: Rural Impact + Household Impact + LB/LC Matrix */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#14221C] text-white rounded-xl p-6">
                <p className="text-xs text-[#C6D1CB]">Ingreso agrícola mensual estimado</p>
                <p className="mt-2 font-mono text-3xl font-semibold tabular-nums">
                  ${projectedMonthlyIncome.toFixed(0)}
                  <span className="text-sm font-normal text-[#9ED6B7]"> /mes</span>
                </p>
                <p className="mt-2 text-xs text-[#C6D1CB] tabular-nums">
                  +{incomeGrowthPct.toFixed(1)}% sobre la línea base de USD 300/mes ·{' '}
                  <span className="text-white font-medium">
                    +${totalExtraRuralAnnual.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                  </span>{' '}
                  extra/año distribuidos entre 150 familias
                </p>
              </div>

              <div className="bg-white border border-[#D8DFD5] rounded-xl p-6">
                <p className="text-xs text-[#46574E]">Beneficio directo para el hogar en Quito</p>
                <p className="mt-2 font-mono text-3xl font-semibold text-[#1B6B45] tabular-nums">
                  ${annualHouseholdSavings.toLocaleString('en-US', { maximumFractionDigits: 0 })}
                  <span className="text-sm font-normal text-[#46574E]"> /año ahorrados</span>
                </p>
                <p className="mt-2 text-xs text-[#46574E] tabular-nums">
                  Además de ~{hoursSavedYear} horas anuales ahorradas en compras y tarifa IVA 0% en
                  alimentos agrícolas naturales.
                </p>
              </div>
            </div>

            {/* LB vs LC Verification Table */}
            <div className="bg-white border border-[#D8DFD5] rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E4E8E2] flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#14221C]">
                  Matriz de Retorno Social: Línea Base (LB) vs Línea de Comparación (LC)
                </h3>
                <span className="text-xs font-mono text-[#64756B] tabular-nums">
                  {annualBaskets.toLocaleString('en-US')} canastas/año
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#FAF9F6] border-b border-[#E4E8E2] text-xs text-[#46574E]">
                      <th className="py-3 px-4 font-medium">Indicador de Impacto</th>
                      <th className="py-3 px-4 font-medium text-right">Línea Base (LB)</th>
                      <th className="py-3 px-4 font-medium text-right">Con Proyecto (LC)</th>
                      <th className="py-3 px-4 font-medium text-right">Variación Neta</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2F4F1] tabular-nums">
                    <tr>
                      <td className="py-3 px-4 text-[#14221C]">
                        Participación del agricultor en precio final
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#64756B]">35.0%</td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-[#1B6B45]">
                        52.1% ($12.50)
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#1B6B45]">+17.1 pp</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-[#14221C]">
                        Ingreso agrícola mensual por familia
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#64756B]">USD 300</td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-[#14221C]">
                        USD {projectedMonthlyIncome.toFixed(0)}
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#1B6B45]">
                        +{incomeGrowthPct.toFixed(1)}%
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-[#14221C]">
                        Familias vinculadas y empleos IESS
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#64756B]">0 · 0</td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-[#14221C]">
                        150 · 6 plazas
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#14221C]">
                        +${(totalExtraRuralAnnual / 1000).toFixed(1)}k/año
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-[#14221C]">
                        Incidencia de pobreza por ingresos (meta)
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#64756B]">
                        37.6% (INEC)
                      </td>
                      <td className="py-3 px-4 text-right font-mono font-semibold text-[#1B6B45]">
                        {projectedPovertyRate.toFixed(1)}%
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-[#1B6B45]">
                        -{(37.6 - projectedPovertyRate).toFixed(1)} pp
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
