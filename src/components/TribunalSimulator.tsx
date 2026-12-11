import React, { useMemo, useState } from 'react';
import { Printer, RotateCcw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import {
  BASE_FINANCIAL_INPUTS,
  FinancialInputs,
  computeTornadoSensitivity,
  evaluateFinancialModel,
} from '../utils/financialModel';

type ChartTab = 'breakeven' | 'cashflow' | 'tornado';

export const TribunalSimulator: React.FC = () => {
  const [inputs, setInputs] = useState<FinancialInputs>(BASE_FINANCIAL_INPUTS);
  const [activeChart, setActiveChart] = useState<ChartTab>('breakeven');

  const results = useMemo(() => evaluateFinancialModel(inputs), [inputs]);
  const tornado = useMemo(() => computeTornadoSensitivity(inputs), [inputs]);

  const isViable = results.npv >= 0 && (results.irrPct ?? -100) >= inputs.tmarPct;

  const applyPreset = (preset: 'base' | 'piloto' | 'optimista' | 'adverso') => {
    if (preset === 'base') {
      setInputs(BASE_FINANCIAL_INPUTS);
    } else if (preset === 'piloto') {
      setInputs({
        ...BASE_FINANCIAL_INPUTS,
        demandScalePct: 70,
        fixedCostYear1: 88000,
      });
    } else if (preset === 'optimista') {
      setInputs({
        ...BASE_FINANCIAL_INPUTS,
        demandScalePct: 120,
      });
    } else {
      // Exact multivariable adverse scenario from Report Page 13 & Deck Slide 11
      setInputs({
        price: 24.0 * 0.95, // $22.80 (-5%)
        demandScalePct: 85, // -15%
        variableCost: 17.1,
        fixedCostYear1: 97900 * 1.1, // +10%
        tmarPct: 14.38,
      });
    }
  };

  const fmtMoney = (n: number) => {
    const abs = Math.abs(n);
    const formatted = abs.toLocaleString('en-US', { maximumFractionDigits: 0 });
    return n < 0 ? `-$${formatted}` : `$${formatted}`;
  };

  return (
    <section id="simulador" className="py-16 bg-[#F2F4F1]/60 border-b border-[#D8DFD5]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm text-[#46574E]">
              04. Simulador de viabilidad y sensibilidad para el tribunal
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#14221C] tracking-tight [text-wrap:balance]">
              Pon a prueba las variables críticas del modelo financiero
            </h2>
            <p className="mt-3 text-base text-[#46574E] leading-relaxed">
              Calculado en vivo con el flujo de caja a 5 años (IVA 0%, PT 15%, IR 25%, TMAR Baca
              Urbina 14.38% e inversión inicial de USD 106,365).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => setInputs(BASE_FINANCIAL_INPUTS)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#14221C] bg-white border border-[#D8DFD5] hover:bg-[#FAF9F6] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Caso base</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#14221C] hover:bg-[#23382F] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Imprimir ficha</span>
            </button>
          </div>
        </div>

        {/* Scenario Presets */}
        <div className="mt-6 flex flex-wrap items-center gap-2 no-print">
          <span className="text-xs font-medium text-[#46574E] mr-1">Escenarios del estudio:</span>
          <button
            type="button"
            onClick={() => applyPreset('base')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-[#D8DFD5] hover:border-[#1B6B45] rounded-lg text-[#14221C] transition-colors whitespace-nowrap cursor-pointer"
          >
            Base ($24 · 100%)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('optimista')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-[#D8DFD5] hover:border-[#1B6B45] rounded-lg text-[#14221C] transition-colors whitespace-nowrap cursor-pointer"
          >
            Optimista (+20% Demanda)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('adverso')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-[#D8DFD5] hover:border-[#C96A1B] rounded-lg text-[#14221C] transition-colors whitespace-nowrap cursor-pointer"
          >
            Adverso Multivariable (-5% P, -15% D, +10% CF)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('piloto')}
            className="px-3 py-1.5 text-xs font-medium bg-white border border-[#D8DFD5] hover:border-[#1B6B45] rounded-lg text-[#14221C] transition-colors whitespace-nowrap cursor-pointer"
          >
            Arranque Conservador (70% Demanda)
          </button>
        </div>

        {/* Top Live KPI Strip */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div
            className={`rounded-xl p-5 border ${
              isViable
                ? 'bg-[#14221C] text-white border-[#14221C]'
                : 'bg-[#FFF5F2] text-[#14221C] border-[#B8332A]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-xs ${isViable ? 'text-[#C6D1CB]' : 'text-[#7A271A]'}`}>
                VAN (TMAR {inputs.tmarPct.toFixed(2)}%)
              </span>
              {isViable ? (
                <CheckCircle2 className="w-4 h-4 text-[#9ED6B7]" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-[#B8332A]" aria-hidden="true" />
              )}
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">
              {fmtMoney(results.npv)}
            </p>
            <p className={`mt-1 text-xs ${isViable ? 'text-[#9ED6B7]' : 'text-[#B8332A] font-medium'}`}>
              {isViable ? 'Viable: crea valor presente' : 'No viable bajo estos supuestos'}
            </p>
          </div>

          <div className="bg-white border border-[#D8DFD5] rounded-xl p-5">
            <p className="text-xs text-[#46574E]">TIR del Proyecto</p>
            <p
              className={`mt-2 font-mono text-2xl font-semibold tabular-nums ${
                (results.irrPct ?? 0) >= inputs.tmarPct ? 'text-[#1B6B45]' : 'text-[#B8332A]'
              }`}
            >
              {results.irrPct !== null ? `${results.irrPct.toFixed(1)}%` : 'N/A'}
            </p>
            <p className="mt-1 text-xs text-[#64756B] tabular-nums">
              {(results.irrPct ?? 0) >= inputs.tmarPct
                ? `${((results.irrPct ?? 0) / inputs.tmarPct).toFixed(1)}x sobre TMAR`
                : `Bajo TMAR (${inputs.tmarPct.toFixed(2)}%)`}
            </p>
          </div>

          <div className="bg-white border border-[#D8DFD5] rounded-xl p-5">
            <p className="text-xs text-[#46574E]">Relación B / C</p>
            <p className="mt-2 font-mono text-2xl font-semibold text-[#14221C] tabular-nums">
              {results.bcRatio.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-[#64756B] tabular-nums">
              USD {results.bcRatio.toFixed(2)} por cada $1
            </p>
          </div>

          <div className="bg-white border border-[#D8DFD5] rounded-xl p-5">
            <p className="text-xs text-[#46574E]">Recuperación (PRI)</p>
            <p className="mt-2 font-mono text-2xl font-semibold text-[#14221C] tabular-nums">
              {results.paybackSimpleYears !== null
                ? `${results.paybackSimpleYears.toFixed(2)} años`
                : '> 5 años'}
            </p>
            <p className="mt-1 text-xs text-[#64756B] tabular-nums">
              {results.paybackDiscountedYears !== null
                ? `${results.paybackDiscountedYears.toFixed(2)} años descontado`
                : 'No recupera en 5 años'}
            </p>
          </div>

          <div className="bg-white border border-[#D8DFD5] rounded-xl p-5">
            <p className="text-xs text-[#46574E]">Punto de equilibrio (Año 1)</p>
            <p className="mt-2 font-mono text-2xl font-semibold text-[#14221C] tabular-nums">
              {Number.isFinite(results.breakEvenBaskets)
                ? results.breakEvenBaskets.toLocaleString('en-US')
                : 'Inviable'}
            </p>
            <p className="mt-1 text-xs text-[#64756B] tabular-nums">
              {Number.isFinite(results.breakEvenWeekly)
                ? `~${results.breakEvenWeekly}/sem (${results.breakEvenCapacityPct.toFixed(0)}% cap.)`
                : 'Margen <= 0'}
            </p>
          </div>
        </div>

        {/* Sliders + Interactive Charts */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Parameter Controls */}
          <div className="lg:col-span-5 bg-white border border-[#D8DFD5] rounded-xl p-6 space-y-5">
            <h3 className="text-base font-semibold text-[#14221C] pb-3 border-b border-[#E4E8E2]">
              Parámetros de estrés financiero
            </h3>

            {/* Price */}
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <label htmlFor="sim-price" className="text-xs font-medium text-[#14221C]">
                  Precio de canasta (Punto crítico: $21.91)
                </label>
                <span className="font-mono text-sm font-semibold text-[#14221C] tabular-nums">
                  ${inputs.price.toFixed(2)}
                </span>
              </div>
              <input
                id="sim-price"
                type="range"
                min={19.2}
                max={28.8}
                step={0.1}
                value={inputs.price}
                onChange={(e) => setInputs({ ...inputs, price: Number(e.target.value) })}
                className="w-full cj-slider"
              />
              <p className="mt-1 text-[11px] text-[#64756B] font-mono tabular-nums">
                Margen contribución: ${results.contributionMargin.toFixed(2)} (
                {results.contributionMarginPct.toFixed(1)}%)
              </p>
            </div>

            {/* Demand */}
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <label htmlFor="sim-demand" className="text-xs font-medium text-[#14221C]">
                  Escala de demanda (Punto crítico: 68.7%)
                </label>
                <span className="font-mono text-sm font-semibold text-[#14221C] tabular-nums">
                  {inputs.demandScalePct.toFixed(0)}%
                </span>
              </div>
              <input
                id="sim-demand"
                type="range"
                min={60}
                max={130}
                step={1}
                value={inputs.demandScalePct}
                onChange={(e) => setInputs({ ...inputs, demandScalePct: Number(e.target.value) })}
                className="w-full cj-slider"
              />
              <p className="mt-1 text-[11px] text-[#64756B] font-mono tabular-nums">
                Año 1: {results.yearly[0].baskets.toLocaleString('en-US')} canastas → Año 5:{' '}
                {results.yearly[4].baskets.toLocaleString('en-US')}
              </p>
            </div>

            {/* Variable Cost */}
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <label htmlFor="sim-vc" className="text-xs font-medium text-[#14221C]">
                  Costo variable unitario (Punto crítico: $19.16)
                </label>
                <span className="font-mono text-sm font-semibold text-[#14221C] tabular-nums">
                  ${inputs.variableCost.toFixed(2)}
                </span>
              </div>
              <input
                id="sim-vc"
                type="range"
                min={15.0}
                max={20.5}
                step={0.1}
                value={inputs.variableCost}
                onChange={(e) => setInputs({ ...inputs, variableCost: Number(e.target.value) })}
                className="w-full cj-slider"
              />
            </div>

            {/* Fixed Cost */}
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <label htmlFor="sim-fc" className="text-xs font-medium text-[#14221C]">
                  Costos fijos Año 1 (Punto crítico: $150,800)
                </label>
                <span className="font-mono text-sm font-semibold text-[#14221C] tabular-nums">
                  ${inputs.fixedCostYear1.toLocaleString('en-US')}
                </span>
              </div>
              <input
                id="sim-fc"
                type="range"
                min={75000}
                max={160000}
                step={500}
                value={inputs.fixedCostYear1}
                onChange={(e) => setInputs({ ...inputs, fixedCostYear1: Number(e.target.value) })}
                className="w-full cj-slider"
              />
            </div>

            {/* TMAR */}
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <label htmlFor="sim-tmar" className="text-xs font-medium text-[#14221C]">
                  Tasa de descuento TMAR (Base Baca Urbina: 14.38%)
                </label>
                <span className="font-mono text-sm font-semibold text-[#14221C] tabular-nums">
                  {inputs.tmarPct.toFixed(2)}%
                </span>
              </div>
              <input
                id="sim-tmar"
                type="range"
                min={8.0}
                max={22.0}
                step={0.25}
                value={inputs.tmarPct}
                onChange={(e) => setInputs({ ...inputs, tmarPct: Number(e.target.value) })}
                className="w-full cj-slider"
              />
            </div>
          </div>

          {/* Right: Interactive Charts */}
          <div className="lg:col-span-7 bg-white border border-[#D8DFD5] rounded-xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E4E8E2]">
              <h3 className="text-base font-semibold text-[#14221C]">
                Visualización financiera en vivo
              </h3>
              <div
                role="tablist"
                aria-label="Seleccionar gráfico financiero"
                className="flex items-center p-1 bg-[#F2F4F1] rounded-lg"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeChart === 'breakeven'}
                  onClick={() => setActiveChart('breakeven')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeChart === 'breakeven'
                      ? 'bg-white text-[#14221C] shadow-xs'
                      : 'text-[#46574E] hover:text-[#14221C]'
                  }`}
                >
                  Punto de Equilibrio
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeChart === 'cashflow'}
                  onClick={() => setActiveChart('cashflow')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeChart === 'cashflow'
                      ? 'bg-white text-[#14221C] shadow-xs'
                      : 'text-[#46574E] hover:text-[#14221C]'
                  }`}
                >
                  Flujo de Caja
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeChart === 'tornado'}
                  onClick={() => setActiveChart('tornado')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    activeChart === 'tornado'
                      ? 'bg-white text-[#14221C] shadow-xs'
                      : 'text-[#46574E] hover:text-[#14221C]'
                  }`}
                >
                  Tornado (±10%)
                </button>
              </div>
            </div>

            <div className="mt-5">
              {activeChart === 'breakeven' && (
                <BreakEvenChart
                  price={inputs.price}
                  variableCost={inputs.variableCost}
                  fixedCost={inputs.fixedCostYear1}
                  breakEvenBaskets={results.breakEvenBaskets}
                  breakEvenDollars={results.breakEvenDollars}
                  year1Baskets={results.yearly[0].baskets}
                />
              )}
              {activeChart === 'cashflow' && (
                <CashFlowBarChart
                  initialInvestment={results.initialInvestment}
                  yearly={results.yearly}
                />
              )}
              {activeChart === 'tornado' && <TornadoChart rows={tornado} />}
            </div>
          </div>
        </div>

        {/* Full 5-Year Cash Flow Ledger Table */}
        <div className="mt-6 bg-white border border-[#D8DFD5] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E4E8E2] flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#14221C]">
              Flujo de caja proyectado a 5 años (USD)
            </h3>
            <span className="text-xs text-[#64756B]">
              Costos fijos crecen 3% anual · Valor de desecho Año 5: $52,115
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#FAF9F6] border-b border-[#E4E8E2] text-[#46574E]">
                  <th className="py-3 px-4 font-medium">Rubro (USD)</th>
                  <th className="py-3 px-3 font-medium text-right">Año 0</th>
                  {results.yearly.map((y) => (
                    <th key={y.year} className="py-3 px-3 font-medium text-right">
                      Año {y.year}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2F4F1] font-mono tabular-nums text-xs sm:text-sm">
                <tr>
                  <td className="py-2.5 px-4 font-sans text-[#14221C]">Canastas vendidas</td>
                  <td className="py-2.5 px-3 text-right text-[#64756B]">—</td>
                  {results.yearly.map((y) => (
                    <td key={y.year} className="py-2.5 px-3 text-right text-[#14221C]">
                      {y.baskets.toLocaleString('en-US')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-sans text-[#14221C]">Ingresos por ventas</td>
                  <td className="py-2.5 px-3 text-right text-[#64756B]">—</td>
                  {results.yearly.map((y) => (
                    <td key={y.year} className="py-2.5 px-3 text-right text-[#14221C]">
                      {fmtMoney(y.revenue)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-sans text-[#46574E]">
                    (−) Costos variables y fijos
                  </td>
                  <td className="py-2.5 px-3 text-right text-[#64756B]">—</td>
                  {results.yearly.map((y) => (
                    <td key={y.year} className="py-2.5 px-3 text-right text-[#46574E]">
                      {fmtMoney(-(y.variableCosts + y.fixedCosts))}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-sans text-[#46574E]">
                    Utilidad neta (tras 15% PT y 25% IR)
                  </td>
                  <td className="py-2.5 px-3 text-right text-[#64756B]">—</td>
                  {results.yearly.map((y) => (
                    <td
                      key={y.year}
                      className={`py-2.5 px-3 text-right ${
                        y.netIncome < 0 ? 'text-[#B8332A]' : 'text-[#14221C]'
                      }`}
                    >
                      {fmtMoney(y.netIncome)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 px-4 font-sans text-[#46574E]">
                    (+) Deprec., amort. y valor desecho
                  </td>
                  <td className="py-2.5 px-3 text-right text-[#64756B]">—</td>
                  {results.yearly.map((y) => (
                    <td key={y.year} className="py-2.5 px-3 text-right text-[#46574E]">
                      {fmtMoney(y.nonCashAddBack + y.residualValue)}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#FAF9F6] font-semibold">
                  <td className="py-3 px-4 font-sans text-[#14221C]">Flujo Neto de Caja</td>
                  <td className="py-3 px-3 text-right text-[#B8332A]">
                    {fmtMoney(-results.initialInvestment)}
                  </td>
                  {results.yearly.map((y) => (
                    <td
                      key={y.year}
                      className={`py-3 px-3 text-right ${
                        y.netCashFlow < 0 ? 'text-[#B8332A]' : 'text-[#1B6B45]'
                      }`}
                    >
                      {fmtMoney(y.netCashFlow)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

/* --- Interactive SVG Charts --- */

function BreakEvenChart({
  price,
  variableCost,
  fixedCost,
  breakEvenBaskets,
  breakEvenDollars,
  year1Baskets,
}: {
  price: number;
  variableCost: number;
  fixedCost: number;
  breakEvenBaskets: number;
  breakEvenDollars: number;
  year1Baskets: number;
}) {
  const maxX = 36000;
  const maxY = Math.max(900000, maxX * price * 1.05);
  const w = 520;
  const h = 250;
  const padL = 56;
  const padR = 20;
  const padT = 20;
  const padB = 34;

  const toX = (q: number) => padL + (Math.min(q, maxX) / maxX) * (w - padL - padR);
  const toY = (val: number) => h - padB - (Math.min(val, maxY) / maxY) * (h - padT - padB);

  const peVisible = Number.isFinite(breakEvenBaskets) && breakEvenBaskets <= maxX;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Gráfico de punto de equilibrio Costo Volumen Utilidad">
        {/* Axes */}
        <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="#D8DFD5" strokeWidth="1" />
        <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="#D8DFD5" strokeWidth="1" />

        {/* Horizontal Y grid labels */}
        {[0, 300000, 600000, 900000].map((v) => (
          <g key={v}>
            <line
              x1={padL}
              y1={toY(v)}
              x2={w - padR}
              y2={toY(v)}
              stroke="#F2F4F1"
              strokeWidth="1"
            />
            <text
              x={padL - 8}
              y={toY(v) + 3}
              textAnchor="end"
              fontSize="10"
              fill="#64756B"
              fontFamily="IBM Plex Mono, monospace"
            >
              ${v / 1000}k
            </text>
          </g>
        ))}

        {/* Fixed costs dashed line */}
        <line
          x1={padL}
          y1={toY(fixedCost)}
          x2={w - padR}
          y2={toY(fixedCost)}
          stroke="#9BAFA4"
          strokeDasharray="4 4"
          strokeWidth="1.5"
        />

        {/* Total costs line */}
        <line
          x1={toX(0)}
          y1={toY(fixedCost)}
          x2={toX(maxX)}
          y2={toY(fixedCost + maxX * variableCost)}
          stroke="#C96A1B"
          strokeWidth="2.2"
        />

        {/* Revenue line */}
        <line
          x1={toX(0)}
          y1={toY(0)}
          x2={toX(maxX)}
          y2={toY(maxX * price)}
          stroke="#1B6B45"
          strokeWidth="2.4"
        />

        {/* Year 1 actual volume marker */}
        <line
          x1={toX(year1Baskets)}
          y1={padT}
          x2={toX(year1Baskets)}
          y2={h - padB}
          stroke="#14221C"
          strokeOpacity="0.25"
          strokeDasharray="2 3"
        />
        <text
          x={toX(year1Baskets)}
          y={padT + 10}
          textAnchor="middle"
          fontSize="9"
          fill="#46574E"
        >
          Año 1 ({(year1Baskets / 1000).toFixed(1)}k)
        </text>

        {/* Break-even intersection */}
        {peVisible && (
          <g>
            <circle
              cx={toX(breakEvenBaskets)}
              cy={toY(breakEvenDollars)}
              r="5.5"
              fill="#14221C"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <text
              x={Math.min(toX(breakEvenBaskets) + 8, w - 140)}
              y={toY(breakEvenDollars) + 16}
              fontSize="10"
              fontWeight="600"
              fill="#14221C"
              fontFamily="IBM Plex Mono, monospace"
            >
              PE: {breakEvenBaskets.toLocaleString('en-US')} (${Math.round(breakEvenDollars / 1000)}k)
            </text>
          </g>
        )}

        {/* X axis ticks */}
        {[0, 10000, 20000, 30000].map((q) => (
          <text
            key={q}
            x={toX(q)}
            y={h - 12}
            textAnchor="middle"
            fontSize="10"
            fill="#64756B"
            fontFamily="IBM Plex Mono, monospace"
          >
            {q / 1000}k
          </text>
        ))}
      </svg>

      <div className="mt-2 flex flex-wrap items-center gap-5 text-xs text-[#46574E]">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-[#1B6B45]" /> Ingresos totales
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-[#C96A1B]" /> Costos totales
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-0.5 border-t border-dashed border-[#9BAFA4]" /> Costos fijos ($
          {Math.round(fixedCost / 1000)}k)
        </span>
      </div>
    </div>
  );
}

function CashFlowBarChart({
  initialInvestment,
  yearly,
}: {
  initialInvestment: number;
  yearly: Array<{ year: number; netCashFlow: number }>;
}) {
  const bars = [
    { label: 'Año 0', value: -initialInvestment },
    ...yearly.map((y) => ({ label: `Año ${y.year}`, value: y.netCashFlow })),
  ];

  const maxAbs = Math.max(
    180000,
    ...bars.map((b) => Math.abs(b.value))
  );

  const w = 520;
  const h = 250;
  const zeroY = 148;
  const topSpace = 115;
  const botSpace = 75;

  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Flujo neto de caja años 0 a 5">
        <line x1="36" y1={zeroY} x2={w - 16} y2={zeroY} stroke="#14221C" strokeWidth="1" />

        {bars.map((bar, idx) => {
          const slotW = (w - 60) / bars.length;
          const x = 44 + idx * slotW + 10;
          const barW = slotW - 22;
          const isPos = bar.value >= 0;
          const height = isPos
            ? (bar.value / maxAbs) * topSpace
            : (Math.abs(bar.value) / maxAbs) * botSpace;
          const y = isPos ? zeroY - height : zeroY;

          return (
            <g key={bar.label}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={Math.max(2, height)}
                rx="4"
                fill={isPos ? '#1B6B45' : '#B8332A'}
              />
              <text
                x={x + barW / 2}
                y={isPos ? y - 6 : y + height + 13}
                textAnchor="middle"
                fontSize="10"
                fontWeight="600"
                fill={isPos ? '#14221C' : '#B8332A'}
                fontFamily="IBM Plex Mono, monospace"
              >
                {bar.value < 0
                  ? `-$${Math.round(Math.abs(bar.value) / 1000)}k`
                  : `$${(bar.value / 1000).toFixed(1)}k`}
              </text>
              <text
                x={x + barW / 2}
                y={h - 6}
                textAnchor="middle"
                fontSize="10"
                fill="#46574E"
              >
                {bar.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-xs text-[#46574E]">
        Incluye inversión inicial Año 0 (-$106.4k) y recuperación de valor de desecho en Año 5 (+$52.1k).
      </p>
    </div>
  );
}

function TornadoChart({
  rows,
}: {
  rows: Array<{
    label: string;
    lowNpv: number;
    highNpv: number;
    baseNpv: number;
    criticalLimitLabel: string;
    marginLabel: string;
  }>;
}) {
  const minVal = Math.min(-40000, ...rows.map((r) => Math.min(r.lowNpv, r.highNpv)));
  const maxVal = Math.max(300000, ...rows.map((r) => Math.max(r.lowNpv, r.highNpv)));
  const range = maxVal - minVal || 1;
  const toPct = (v: number) => ((v - minVal) / range) * 100;
  const basePct = toPct(rows[0]?.baseNpv ?? 0);
  const zeroPct = toPct(0);

  return (
    <div className="space-y-4">
      <p className="text-xs text-[#46574E]">
        Impacto sobre el VAN ante variaciones individuales de ±10% (línea vertical marca VAN actual:{' '}
        <span className="font-mono font-semibold text-[#14221C]">
          ${Math.round(rows[0]?.baseNpv ?? 0).toLocaleString('en-US')}
        </span>
        ).
      </p>

      <div className="space-y-3.5">
        {rows.map((row) => {
          const leftPct = toPct(Math.min(row.lowNpv, row.baseNpv));
          const rightPct = toPct(Math.max(row.highNpv, row.baseNpv));
          const lowWidth = Math.max(0.5, basePct - leftPct);
          const highWidth = Math.max(0.5, rightPct - basePct);

          return (
            <div key={row.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#14221C]">{row.label}</span>
                <span className="font-mono text-[#46574E] tabular-nums">
                  ${Math.round(row.lowNpv / 1000)}k / +${Math.round(row.highNpv / 1000)}k · Límite{' '}
                  {row.criticalLimitLabel} ({row.marginLabel})
                </span>
              </div>
              <div className="relative h-5 bg-[#FAF9F6] border border-[#E4E8E2] rounded-md overflow-hidden">
                {/* Zero line */}
                <div
                  className="absolute top-0 bottom-0 w-px bg-[#14221C]/30"
                  style={{ left: `${zeroPct}%` }}
                />
                {/* Downside bar */}
                <div
                  className="absolute top-1 bottom-1 bg-[#B8332A]/85 rounded-l-xs"
                  style={{ left: `${leftPct}%`, width: `${lowWidth}%` }}
                />
                {/* Upside bar */}
                <div
                  className="absolute top-1 bottom-1 bg-[#1B6B45] rounded-r-xs"
                  style={{ left: `${basePct}%`, width: `${highWidth}%` }}
                />
                {/* Base VAN line */}
                <div
                  className="absolute top-0 bottom-0 w-0.5 bg-[#14221C]"
                  style={{ left: `${basePct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
