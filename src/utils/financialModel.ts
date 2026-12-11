export interface FinancialInputs {
  price: number; // Base: 24.00
  demandScalePct: number; // Base: 100 (%)
  variableCost: number; // Base: 17.10
  fixedCostYear1: number; // Base: 97900
  tmarPct: number; // Base: 14.38 (%)
}

export interface YearlyProjection {
  year: number;
  baskets: number;
  revenue: number;
  variableCosts: number;
  fixedCosts: number;
  depreciation: number;
  amortization: number;
  ebt: number; // Utilidad antes de participación e impuestos
  workerShare: number; // 15% PT
  incomeTax: number; // 25% IR
  netIncome: number;
  nonCashAddBack: number;
  residualValue: number;
  netCashFlow: number;
  discountedCashFlow: number;
  cumulativeCashFlow: number;
  cumulativeDiscountedCashFlow: number;
}

export interface FinancialResults {
  initialInvestment: number;
  contributionMargin: number;
  contributionMarginPct: number;
  breakEvenBaskets: number;
  breakEvenWeekly: number;
  breakEvenDollars: number;
  breakEvenCapacityPct: number;
  npv: number; // VAN
  irrPct: number | null; // TIR
  bcRatio: number; // Relación Beneficio / Costo
  paybackSimpleYears: number | null; // PRI simple
  paybackDiscountedYears: number | null; // PRI descontado
  yearly: YearlyProjection[];
  farmerSharePct: number;
  year3FarmerMonthlyIncome: number;
  year3TotalExtraRuralIncome: number;
}

export const BASE_FINANCIAL_INPUTS: FinancialInputs = {
  price: 24.0,
  demandScalePct: 100,
  variableCost: 17.1,
  fixedCostYear1: 97900,
  tmarPct: 14.38,
};

const BASE_BASKETS = [16000, 24000, 32000, 38000, 43000];
const INITIAL_INVESTMENT = 106365;
const FIXED_COST_GROWTH = 0.03;
const DEPRECIATION_BY_YEAR = [8717, 8717, 8717, 7050, 7050];
const AMORTIZATION_BY_YEAR = [2800, 2800, 2800, 2800, 2800];
const RESIDUAL_VALUE_YEAR_5 = 52115;
const INSTALLED_CAPACITY_ANNUAL = 50000;

function computeIRR(cashFlows: number[]): number | null {
  // Check sign change
  const hasPositive = cashFlows.some((cf, idx) => idx > 0 && cf > 0);
  if (!hasPositive) return null;

  let low = -0.85;
  let high = 3.0;

  const npvAt = (r: number) =>
    cashFlows.reduce((acc, cf, t) => acc + cf / Math.pow(1 + r, t), 0);

  let fLow = npvAt(low);
  let fHigh = npvAt(high);

  if (fLow * fHigh > 0) {
    // Expand upper bound if extremely profitable
    high = 10.0;
    fHigh = npvAt(high);
    if (fLow * fHigh > 0) return null;
  }

  for (let i = 0; i < 80; i++) {
    const mid = (low + high) / 2;
    const fMid = npvAt(mid);
    if (Math.abs(fMid) < 1e-4) return mid * 100;
    if (fLow * fMid <= 0) {
      high = mid;
      fHigh = fMid;
    } else {
      low = mid;
      fLow = fMid;
    }
  }
  return ((low + high) / 2) * 100;
}

export function evaluateFinancialModel(inputs: FinancialInputs): FinancialResults {
  const { price, demandScalePct, variableCost, fixedCostYear1, tmarPct } = inputs;
  const r = tmarPct / 100;
  const scale = demandScalePct / 100;

  const yearly: YearlyProjection[] = [];
  let cumulativeCF = -INITIAL_INVESTMENT;
  let cumulativeDCF = -INITIAL_INVESTMENT;
  let paybackSimpleYears: number | null = null;
  let paybackDiscountedYears: number | null = null;
  let pvInflows = 0;
  let pvOutflows = INITIAL_INVESTMENT;

  for (let idx = 0; idx < 5; idx++) {
    const year = idx + 1;
    const baskets = Math.round(BASE_BASKETS[idx] * scale);
    const revenue = baskets * price;
    const variableCosts = baskets * variableCost;
    const fixedCosts = fixedCostYear1 * Math.pow(1 + FIXED_COST_GROWTH, idx);
    const depreciation = DEPRECIATION_BY_YEAR[idx];
    const amortization = AMORTIZATION_BY_YEAR[idx];

    const ebt = revenue - variableCosts - fixedCosts - depreciation - amortization;
    const workerShare = ebt > 0 ? ebt * 0.15 : 0;
    const taxBase = ebt - workerShare;
    const incomeTax = taxBase > 0 ? taxBase * 0.25 : 0;
    const netIncome = ebt - workerShare - incomeTax;

    const nonCashAddBack = depreciation + amortization;
    const residualValue = year === 5 ? RESIDUAL_VALUE_YEAR_5 : 0;
    const netCashFlow = netIncome + nonCashAddBack + residualValue;
    const discountFactor = Math.pow(1 + r, year);
    const discountedCashFlow = netCashFlow / discountFactor;

    const prevCumCF = cumulativeCF;
    cumulativeCF += netCashFlow;
    if (paybackSimpleYears === null && cumulativeCF >= 0 && netCashFlow > 0) {
      paybackSimpleYears = idx + Math.abs(prevCumCF) / netCashFlow;
    }

    const prevCumDCF = cumulativeDCF;
    cumulativeDCF += discountedCashFlow;
    if (paybackDiscountedYears === null && cumulativeDCF >= 0 && discountedCashFlow > 0) {
      paybackDiscountedYears = idx + Math.abs(prevCumDCF) / discountedCashFlow;
    }

    if (discountedCashFlow >= 0) {
      pvInflows += discountedCashFlow;
    } else {
      pvOutflows += Math.abs(discountedCashFlow);
    }

    yearly.push({
      year,
      baskets,
      revenue,
      variableCosts,
      fixedCosts,
      depreciation,
      amortization,
      ebt,
      workerShare,
      incomeTax,
      netIncome,
      nonCashAddBack,
      residualValue,
      netCashFlow,
      discountedCashFlow,
      cumulativeCashFlow: cumulativeCF,
      cumulativeDiscountedCashFlow: cumulativeDCF,
    });
  }

  const npv = cumulativeDCF;
  const irrPct = computeIRR([-INITIAL_INVESTMENT, ...yearly.map((y) => y.netCashFlow)]);
  const bcRatio = pvOutflows > 0 ? pvInflows / pvOutflows : 0;

  const contributionMargin = price - variableCost;
  const contributionMarginPct = price > 0 ? (contributionMargin / price) * 100 : 0;
  const breakEvenBaskets =
    contributionMargin > 0 ? Math.round(fixedCostYear1 / contributionMargin) : Infinity;
  const breakEvenWeekly =
    Number.isFinite(breakEvenBaskets) ? Math.round(breakEvenBaskets / 50) : Infinity;
  const breakEvenDollars =
    Number.isFinite(breakEvenBaskets) ? breakEvenBaskets * price : Infinity;
  const breakEvenCapacityPct =
    Number.isFinite(breakEvenBaskets)
      ? (breakEvenBaskets / INSTALLED_CAPACITY_ANNUAL) * 100
      : Infinity;

  // Farmer income calculation using exact formula from report:
  // Farmer payment per basket scales proportionally if variable cost changes, or stays $12.50 in base
  const farmerPayment = Math.max(0, 12.5 + (variableCost - 17.1) * 0.5);
  const farmerSharePct = price > 0 ? (farmerPayment / price) * 100 : 0;
  const extraPerBasket = Math.max(0, farmerPayment - price * 0.35);
  const year3Baskets = yearly[2]?.baskets ?? 32000;
  const year3TotalExtraRuralIncome = year3Baskets * extraPerBasket;
  const year3FarmerMonthlyIncome = 300 + year3TotalExtraRuralIncome / 150 / 12;

  return {
    initialInvestment: INITIAL_INVESTMENT,
    contributionMargin,
    contributionMarginPct,
    breakEvenBaskets,
    breakEvenWeekly,
    breakEvenDollars,
    breakEvenCapacityPct,
    npv,
    irrPct,
    bcRatio,
    paybackSimpleYears,
    paybackDiscountedYears,
    yearly,
    farmerSharePct,
    year3FarmerMonthlyIncome,
    year3TotalExtraRuralIncome,
  };
}

export interface TornadoRow {
  label: string;
  lowNpv: number;
  highNpv: number;
  baseNpv: number;
  criticalLimitLabel: string;
  marginLabel: string;
}

export function computeTornadoSensitivity(inputs: FinancialInputs): TornadoRow[] {
  const baseNpv = evaluateFinancialModel(inputs).npv;

  const priceLow = evaluateFinancialModel({ ...inputs, price: inputs.price * 0.9 }).npv;
  const priceHigh = evaluateFinancialModel({ ...inputs, price: inputs.price * 1.1 }).npv;

  // Note: for cost variables, +10% lowers NPV and -10% raises NPV
  const vcLow = evaluateFinancialModel({ ...inputs, variableCost: inputs.variableCost * 1.1 }).npv;
  const vcHigh = evaluateFinancialModel({ ...inputs, variableCost: inputs.variableCost * 0.9 }).npv;

  const demLow = evaluateFinancialModel({ ...inputs, demandScalePct: inputs.demandScalePct * 0.9 }).npv;
  const demHigh = evaluateFinancialModel({ ...inputs, demandScalePct: inputs.demandScalePct * 1.1 }).npv;

  const fcLow = evaluateFinancialModel({ ...inputs, fixedCostYear1: inputs.fixedCostYear1 * 1.1 }).npv;
  const fcHigh = evaluateFinancialModel({ ...inputs, fixedCostYear1: inputs.fixedCostYear1 * 0.9 }).npv;

  return [
    {
      label: 'Precio de venta (±10%)',
      lowNpv: priceLow,
      highNpv: priceHigh,
      baseNpv,
      criticalLimitLabel: '$21.91',
      marginLabel: '-8.7%',
    },
    {
      label: 'Costo variable (±10%)',
      lowNpv: vcLow,
      highNpv: vcHigh,
      baseNpv,
      criticalLimitLabel: '$19.16',
      marginLabel: '+12.1%',
    },
    {
      label: 'Demanda proyectada (±10%)',
      lowNpv: demLow,
      highNpv: demHigh,
      baseNpv,
      criticalLimitLabel: '68.7%',
      marginLabel: '-31.3%',
    },
    {
      label: 'Gastos fijos (±10%)',
      lowNpv: fcLow,
      highNpv: fcHigh,
      baseNpv,
      criticalLimitLabel: '$150.8k',
      marginLabel: '+54.1%',
    },
  ];
}
