export interface ProduceItem {
  id: string;
  name: string;
  category: 'Tubérculos y Raíces' | 'Hortalizas' | 'Granos Andinos' | 'Frutas de Altura';
  parish: 'Latacunga' | 'Pujilí' | 'Saquisilí';
  altitude: string;
  association: string;
  weightLabel: string;
  harvestDay: string;
  description: string;
  defaultInBase: boolean;
  accentHex: string;
}

export interface BasketPlan {
  id: 'pareja' | 'familiar' | 'corporativa';
  name: string;
  audience: string;
  price: number;
  farmerPayment: number;
  productCount: number;
  approxWeightKg: number;
  description: string;
  isBaseModel: boolean;
}

export interface OperationalStage {
  step: string;
  dayLabel: string;
  title: string;
  location: string;
  temperature: string;
  summary: string;
  controls: string[];
  costAllocation: string;
}

export const PRODUCE_CATALOG: ProduceItem[] = [
  {
    id: 'papa-chola',
    name: 'Papa Chola Agroecológica',
    category: 'Tubérculos y Raíces',
    parish: 'Latacunga',
    altitude: '3,150 msnm',
    association: 'Asoc. Productores San Juan de Pastocalle',
    weightLabel: '2.0 kg',
    harvestDay: 'Martes 06:00',
    description: 'Cultivada sin fungicidas sintéticos en suelos volcánicos de Cotopaxi.',
    defaultInBase: true,
    accentHex: '#A67C52',
  },
  {
    id: 'brocoli-altura',
    name: 'Brócoli de Altura',
    category: 'Hortalizas',
    parish: 'Pujilí',
    altitude: '2,980 msnm',
    association: 'Red Agroecológica Jatun Yaku',
    weightLabel: '0.8 kg',
    harvestDay: 'Martes 07:30',
    description: 'Floretes compactos cosechados al amanecer para conservar firmeza en frío.',
    defaultInBase: true,
    accentHex: '#2D6A4F',
  },
  {
    id: 'zanahoria-criolla',
    name: 'Zanahoria Dulce de Páramo',
    category: 'Tubérculos y Raíces',
    parish: 'Saquisilí',
    altitude: '2,920 msnm',
    association: 'Cooperativa Agrícola Sumak Allpa',
    weightLabel: '1.2 kg',
    harvestDay: 'Martes 06:45',
    description: 'Lavada con agua de vertiente y clasificada por calibre uniforme.',
    defaultInBase: true,
    accentHex: '#D96B27',
  },
  {
    id: 'quinua-real',
    name: 'Quinua Blanca Lavada',
    category: 'Granos Andinos',
    parish: 'Saquisilí',
    altitude: '3,080 msnm',
    association: 'Asociación Mujeres de Canchagua',
    weightLabel: '0.5 kg',
    harvestDay: 'Lote semanal seco',
    description: 'Desaponificada artesanalmente, lista para cocción en 12 minutos.',
    defaultInBase: true,
    accentHex: '#C29B61',
  },
  {
    id: 'lechuga-crespa',
    name: 'Lechuga Crespa Hidropónica/Suelo',
    category: 'Hortalizas',
    parish: 'Latacunga',
    altitude: '2,810 msnm',
    association: 'Huertos Familiares Mulaló',
    weightLabel: '0.5 kg',
    harvestDay: 'Martes 08:15',
    description: 'Hoja crujiente en empaque respirable que evita marchitamiento.',
    defaultInBase: true,
    accentHex: '#40916C',
  },
  {
    id: 'tomate-rinon',
    name: 'Tomate Riñón Invernadero Limpio',
    category: 'Hortalizas',
    parish: 'Latacunga',
    altitude: '2,760 msnm',
    association: 'Fincas Unidas Belisario Quevedo',
    weightLabel: '1.0 kg',
    harvestDay: 'Martes 09:00',
    description: 'Maduración controlada en planta con manejo biológico de plagas.',
    defaultInBase: true,
    accentHex: '#B8332A',
  },
  {
    id: 'cebolla-paitena',
    name: 'Cebolla Paiteña Roja',
    category: 'Tubérculos y Raíces',
    parish: 'Pujilí',
    altitude: '2,890 msnm',
    association: 'Asoc. Campesina La Victoria',
    weightLabel: '1.0 kg',
    harvestDay: 'Martes 07:00',
    description: 'Bulbo firme y aromático curado naturalmente en finca.',
    defaultInBase: true,
    accentHex: '#8E3B59',
  },
  {
    id: 'mora-castilla',
    name: 'Mora de Castilla Andina',
    category: 'Frutas de Altura',
    parish: 'Pujilí',
    altitude: '2,950 msnm',
    association: 'Productores Agroecológicos Guangaje',
    weightLabel: '0.75 kg',
    harvestDay: 'Martes 08:30',
    description: 'Empacada en tarrina ventilada para proteger la integridad de la fruta.',
    defaultInBase: true,
    accentHex: '#5A2A52',
  },
  {
    id: 'chocho-pelado',
    name: 'Chocho Pelado Desamargado',
    category: 'Granos Andinos',
    parish: 'Saquisilí',
    altitude: '3,020 msnm',
    association: 'Asociación Mujeres de Canchagua',
    weightLabel: '0.6 kg',
    harvestDay: 'Martes 09:30',
    description: 'Alto contenido proteico vegetal, procesado con agua pura de altura.',
    defaultInBase: true,
    accentHex: '#D1B380',
  },
  {
    id: 'frutilla-altura',
    name: 'Frutilla Dulce de Cotopaxi',
    category: 'Frutas de Altura',
    parish: 'Latacunga',
    altitude: '2,840 msnm',
    association: 'Huertos Familiares Mulaló',
    weightLabel: '0.75 kg',
    harvestDay: 'Martes 08:00',
    description: 'Cosecha seleccionada en punto óptimo de azúcar natural.',
    defaultInBase: false,
    accentHex: '#C93B3B',
  },
  {
    id: 'col-morada',
    name: 'Col Morada Compacta',
    category: 'Hortalizas',
    parish: 'Pujilí',
    altitude: '2,960 msnm',
    association: 'Red Agroecológica Jatun Yaku',
    weightLabel: '1.0 kg',
    harvestDay: 'Martes 07:45',
    description: 'Rica en antocianinas, ideal para ensaladas frescas o fermentados.',
    defaultInBase: false,
    accentHex: '#63376B',
  },
  {
    id: 'melloco-rosado',
    name: 'Melloco Rosado Andino',
    category: 'Tubérculos y Raíces',
    parish: 'Saquisilí',
    altitude: '3,180 msnm',
    association: 'Cooperativa Agrícola Sumak Allpa',
    weightLabel: '1.0 kg',
    harvestDay: 'Martes 06:30',
    description: 'Tubérculo tradicional de rotación limpia en suelos altoandinos.',
    defaultInBase: false,
    accentHex: '#C75D71',
  },
];

export const BASKET_PLANS: BasketPlan[] = [
  {
    id: 'pareja',
    name: 'Canasta Esencial',
    audience: 'Para 1–2 personas',
    price: 20.0,
    farmerPayment: 10.4,
    productCount: 7,
    approxWeightKg: 6.5,
    description: 'Selección semanal de hortalizas, tubérculos y fruta de altura dentro del rango validado.',
    isBaseModel: false,
  },
  {
    id: 'familiar',
    name: 'Canasta Familiar Base',
    audience: 'Para hogares de 3–5 personas',
    price: 24.0,
    farmerPayment: 12.5,
    productCount: 9,
    approxWeightKg: 9.5,
    description: 'Modelo financiero central del proyecto: 8 a 10 productos frescos con 52% directo al agricultor.',
    isBaseModel: true,
  },
  {
    id: 'corporativa',
    name: 'Canasta Extendida',
    audience: 'Familias amplias o alianzas corporativas',
    price: 28.0,
    farmerPayment: 14.6,
    productCount: 11,
    approxWeightKg: 12.0,
    description: 'Incluye granos andinos adicionales y doble ración de fruta fresca de temporada.',
    isBaseModel: false,
  },
];

export const OPERATIONAL_STAGES: OperationalStage[] = [
  {
    step: '01',
    dayLabel: 'Sábado y Domingo',
    title: 'Pedido y suscripción en plataforma',
    location: 'Hogares urbanos de Quito (150,000 hogares meta)',
    temperature: 'Planificación bajo demanda',
    summary:
      'Los suscriptores confirman o personalizan su canasta de 8 a 10 productos antes del domingo 20:00 con cobro digital anticipado (0% IVA en alimentos agrícolas en estado natural).',
    controls: [
      'Cero sobrecompra: se acopia exactamente lo comprometido para la semana.',
      'Suscripción trimestral a precio fijo ($24.00) para blindar margen de contribución.',
      'Comisión de pasarela digital acotada al 2.5% ($0.60 por canasta).',
    ],
    costAllocation: 'Comisión de pago: $0.60 · Plataforma y trazabilidad',
  },
  {
    step: '02',
    dayLabel: 'Martes',
    title: 'Acopio directo en finca en Cotopaxi',
    location: 'Latacunga, Pujilí y Saquisilí',
    temperature: 'Pre-enfriado en jabas ventiladas',
    summary:
      'El furgón refrigerado propio recolecta la cosecha del día directamente en 3 parroquias asociadas con 150 familias agricultoras, eliminando hasta 3 eslabones de intermediación.',
    controls: [
      'Pago justo garantizado de $12.50 por canasta familiar (52% vs 35% tradicional).',
      'Verificación agronómica de madurez, peso en balanza certificada y origen.',
      'Contratos anuales bajo marco de Economía Popular y Solidaria (EPS).',
    ],
    costAllocation: 'Pago directo al agricultor: $12.50 (52% del precio final)',
  },
  {
    step: '03',
    dayLabel: 'Miércoles',
    title: 'Control de calidad, cámara fría y armado',
    location: 'Bodega Sur de Quito (150 m² · eje Panamericana)',
    temperature: 'Cámara fría a 4 °C constantes',
    summary:
      'Recepción en bodega estratégica cercana a la Panamericana Sur para minimizar flete, limpieza en seco, control de calidad por lote y armado en empaques retornables o biodegradables.',
    controls: [
      'Cadena de frío y clasificación reducen la merma operativa al 4% ($0.50/canasta).',
      'Registro sanitario y buenas prácticas bajo normativa ARCSA.',
      'Etiquetado de trazabilidad con parroquia, asociación y fecha de cosecha.',
    ],
    costAllocation: 'Empaque: $0.90 · Merma controlada (4%): $0.50',
  },
  {
    step: '04',
    dayLabel: 'Jueves y Viernes',
    title: 'Entrega refrigerada de última milla en Quito',
    location: 'Rutas optimizadas Norte, Centro, Sur y Valles',
    temperature: 'Transporte refrigerado 4–6 °C',
    summary:
      'Despacho programado por ventanas horarias con furgón refrigerado propio (capacidad 1,000 canastas/sem) y apoyo de rutas tercerizadas en picos de demanda.',
    controls: [
      'Entrega directa en puerta dentro de las 48–72 horas posteriores a la cosecha.',
      'Ruteo zonal por días (jueves Centro/Sur/Valles, viernes Norte) para optimizar combustible.',
      'Confirmación digital de recepción al hogar suscriptor.',
    ],
    costAllocation: 'Logística última milla: $2.60 · Margen neto operativo: $6.90',
  },
];

export const QUITO_ZONES = [
  'Norte (Iñaquito, La Carolina, Kennedy)',
  'Centro Histórico y La Mariscal',
  'Valles (Cumbayá, Tumbaco, Los Chillos)',
  'Sur (El Recreo, Solanda, Quitumbe)',
];

export const DELIVERY_WINDOWS = [
  'Jueves · 08:00 a 13:00',
  'Jueves · 14:00 a 19:00',
  'Viernes · 08:00 a 13:00',
];

export const MACRO_BENCHMARKS = {
  ruralPovertyIncome: 37.6,
  urbanPovertyIncome: 13.8,
  ruralExtremePoverty: 19.7,
  urbanExtremePoverty: 3.0,
  ruralMultidimensional: 66.9,
  urbanMultidimensional: 29.9,
  ruralGini: 0.474,
  urbanGini: 0.451,
  pymeCreditCeiling: 10.15,
  microCreditCeiling: 22.05,
  inflationJun2026: 1.65,
  countryRiskBps: 453,
  tmarPercent: 14.38,
};
