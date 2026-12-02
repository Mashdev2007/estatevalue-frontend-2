import type {
  PropertyCondition,
  PropertyType,
  ValuationFormValues,
} from '../types/valuation';

export const BRAND_ASSETS = {
  heroHome: '/src/assets/images/hero_american_home_1796195914237.jpg',
  suburbanCraftsman: '/src/assets/images/market_suburban_craftsman_1796195916376.jpg',
  coastalCondo: '/src/assets/images/market_coastal_condo_1796195916224.jpg',
  brickTownhouse: '/src/assets/images/market_brick_townhouse_1796195917316.jpg',
  interiorLiving: '/src/assets/images/valuation_interior_living_1796195917240.jpg',
} as const;

export const SYNTHETIC_DATASET_STATS = {
  totalProperties: 1500,
  totalTransactionRecords: 2614,
  statesCovered: 12,
  propertyTypesCount: 4,
  medianPriceUsd: 485000,
} as const;

export const PROPERTY_TYPE_OPTIONS: PropertyType[] = [
  'Single-Family',
  'Condominium',
  'Townhouse',
  'Multi-Family',
];

export const PROPERTY_CONDITION_OPTIONS: PropertyCondition[] = [
  'Excellent',
  'Good',
  'Average',
  'Fair',
  'Poor',
];

export const MONTH_OPTIONS = [
  { value: '1', label: '01 - January' },
  { value: '2', label: '02 - February' },
  { value: '3', label: '03 - March' },
  { value: '4', label: '04 - April' },
  { value: '5', label: '05 - May' },
  { value: '6', label: '06 - June' },
  { value: '7', label: '07 - July' },
  { value: '8', label: '08 - August' },
  { value: '9', label: '09 - September' },
  { value: '10', label: '10 - October' },
  { value: '11', label: '11 - November' },
  { value: '12', label: '12 - December' },
] as const;

export const US_STATES = [
  { code: 'AL', name: 'Alabama' },
  { code: 'AK', name: 'Alaska' },
  { code: 'AZ', name: 'Arizona' },
  { code: 'AR', name: 'Arkansas' },
  { code: 'CA', name: 'California' },
  { code: 'CO', name: 'Colorado' },
  { code: 'CT', name: 'Connecticut' },
  { code: 'DE', name: 'Delaware' },
  { code: 'DC', name: 'District of Columbia' },
  { code: 'FL', name: 'Florida' },
  { code: 'GA', name: 'Georgia' },
  { code: 'HI', name: 'Hawaii' },
  { code: 'ID', name: 'Idaho' },
  { code: 'IL', name: 'Illinois' },
  { code: 'IN', name: 'Indiana' },
  { code: 'IA', name: 'Iowa' },
  { code: 'KS', name: 'Kansas' },
  { code: 'KY', name: 'Kentucky' },
  { code: 'LA', name: 'Louisiana' },
  { code: 'ME', name: 'Maine' },
  { code: 'MD', name: 'Maryland' },
  { code: 'MA', name: 'Massachusetts' },
  { code: 'MI', name: 'Michigan' },
  { code: 'MN', name: 'Minnesota' },
  { code: 'MS', name: 'Mississippi' },
  { code: 'MO', name: 'Missouri' },
  { code: 'MT', name: 'Montana' },
  { code: 'NE', name: 'Nebraska' },
  { code: 'NV', name: 'Nevada' },
  { code: 'NH', name: 'New Hampshire' },
  { code: 'NJ', name: 'New Jersey' },
  { code: 'NM', name: 'New Mexico' },
  { code: 'NY', name: 'New York' },
  { code: 'NC', name: 'North Carolina' },
  { code: 'ND', name: 'North Dakota' },
  { code: 'OH', name: 'Ohio' },
  { code: 'OK', name: 'Oklahoma' },
  { code: 'OR', name: 'Oregon' },
  { code: 'PA', name: 'Pennsylvania' },
  { code: 'RI', name: 'Rhode Island' },
  { code: 'SC', name: 'South Carolina' },
  { code: 'SD', name: 'South Dakota' },
  { code: 'TN', name: 'Tennessee' },
  { code: 'TX', name: 'Texas' },
  { code: 'UT', name: 'Utah' },
  { code: 'VT', name: 'Vermont' },
  { code: 'VA', name: 'Virginia' },
  { code: 'WA', name: 'Washington' },
  { code: 'WV', name: 'West Virginia' },
  { code: 'WI', name: 'Wisconsin' },
  { code: 'WY', name: 'Wyoming' },
] as const;

export interface PropertyTypeDistributionItem {
  type: PropertyType;
  properties: number;
  sharePercent: number;
  avgPriceUsd: number;
}

export const SYNTHETIC_PROPERTY_TYPE_DISTRIBUTION: PropertyTypeDistributionItem[] = [
  { type: 'Single-Family', properties: 840, sharePercent: 56.0, avgPriceUsd: 562400 },
  { type: 'Condominium', properties: 315, sharePercent: 21.0, avgPriceUsd: 438900 },
  { type: 'Townhouse', properties: 225, sharePercent: 15.0, avgPriceUsd: 472500 },
  { type: 'Multi-Family', properties: 120, sharePercent: 8.0, avgPriceUsd: 785200 },
];

export interface CountySummaryItem {
  county: string;
  primaryType: PropertyType;
  properties: number;
  medianPriceUsd: number;
  avgLivingAreaSqft: number;
  latitude: number;
  longitude: number;
}

export interface StateDistributionItem {
  state: string;
  stateName: string;
  region: 'West' | 'South' | 'Northeast' | 'Midwest';
  properties: number;
  transactions: number;
  medianPriceUsd: number;
  primaryCounty: string;
  latitude: number;
  longitude: number;
  counties: CountySummaryItem[];
}

export const SYNTHETIC_STATE_DISTRIBUTION: StateDistributionItem[] = [
  {
    state: 'CA',
    stateName: 'California',
    region: 'West',
    properties: 245,
    transactions: 438,
    medianPriceUsd: 845000,
    primaryCounty: 'Los Angeles',
    latitude: 34.0522,
    longitude: -118.2437,
    counties: [
      { county: 'Los Angeles', primaryType: 'Single-Family', properties: 102, medianPriceUsd: 895000, avgLivingAreaSqft: 2180, latitude: 34.0522, longitude: -118.2437 },
      { county: 'San Diego', primaryType: 'Condominium', properties: 78, medianPriceUsd: 782000, avgLivingAreaSqft: 1790, latitude: 32.7157, longitude: -117.1611 },
      { county: 'Sacramento', primaryType: 'Single-Family', properties: 65, medianPriceUsd: 615000, avgLivingAreaSqft: 2040, latitude: 38.5816, longitude: -121.4944 },
    ],
  },
  {
    state: 'TX',
    stateName: 'Texas',
    region: 'South',
    properties: 210,
    transactions: 372,
    medianPriceUsd: 415000,
    primaryCounty: 'Travis',
    latitude: 30.2672,
    longitude: -97.7431,
    counties: [
      { county: 'Travis', primaryType: 'Single-Family', properties: 94, medianPriceUsd: 485000, avgLivingAreaSqft: 2390, latitude: 30.2672, longitude: -97.7431 },
      { county: 'Dallas', primaryType: 'Single-Family', properties: 66, medianPriceUsd: 398000, avgLivingAreaSqft: 2240, latitude: 32.7767, longitude: -96.797 },
      { county: 'Harris', primaryType: 'Townhouse', properties: 50, medianPriceUsd: 356000, avgLivingAreaSqft: 2110, latitude: 29.7604, longitude: -95.3698 },
    ],
  },
  {
    state: 'FL',
    stateName: 'Florida',
    region: 'South',
    properties: 175,
    transactions: 310,
    medianPriceUsd: 448000,
    primaryCounty: 'Miami-Dade',
    latitude: 25.7617,
    longitude: -80.1918,
    counties: [
      { county: 'Miami-Dade', primaryType: 'Condominium', properties: 74, medianPriceUsd: 530000, avgLivingAreaSqft: 1680, latitude: 25.7617, longitude: -80.1918 },
      { county: 'Orange', primaryType: 'Single-Family', properties: 56, medianPriceUsd: 412000, avgLivingAreaSqft: 2150, latitude: 28.5383, longitude: -81.3792 },
      { county: 'Hillsborough', primaryType: 'Single-Family', properties: 45, medianPriceUsd: 395000, avgLivingAreaSqft: 2020, latitude: 27.9506, longitude: -82.4572 },
    ],
  },
  {
    state: 'NY',
    stateName: 'New York',
    region: 'Northeast',
    properties: 155,
    transactions: 268,
    medianPriceUsd: 712000,
    primaryCounty: 'Westchester',
    latitude: 41.122,
    longitude: -73.7949,
    counties: [
      { county: 'Westchester', primaryType: 'Single-Family', properties: 64, medianPriceUsd: 785000, avgLivingAreaSqft: 2320, latitude: 41.122, longitude: -73.7949 },
      { county: 'Kings', primaryType: 'Townhouse', properties: 52, medianPriceUsd: 890000, avgLivingAreaSqft: 1840, latitude: 40.6782, longitude: -73.9442 },
      { county: 'Monroe', primaryType: 'Single-Family', properties: 39, medianPriceUsd: 310000, avgLivingAreaSqft: 1960, latitude: 43.1566, longitude: -77.6088 },
    ],
  },
  {
    state: 'WA',
    stateName: 'Washington',
    region: 'West',
    properties: 130,
    transactions: 224,
    medianPriceUsd: 635000,
    primaryCounty: 'King',
    latitude: 47.6062,
    longitude: -122.3321,
    counties: [
      { county: 'King', primaryType: 'Condominium', properties: 76, medianPriceUsd: 695000, avgLivingAreaSqft: 1740, latitude: 47.6062, longitude: -122.3321 },
      { county: 'Snohomish', primaryType: 'Single-Family', properties: 54, medianPriceUsd: 572000, avgLivingAreaSqft: 2210, latitude: 47.979, longitude: -122.2021 },
    ],
  },
  {
    state: 'IL',
    stateName: 'Illinois',
    region: 'Midwest',
    properties: 115,
    transactions: 196,
    medianPriceUsd: 382000,
    primaryCounty: 'Cook',
    latitude: 41.8781,
    longitude: -87.6298,
    counties: [
      { county: 'Cook', primaryType: 'Condominium', properties: 72, medianPriceUsd: 395000, avgLivingAreaSqft: 1690, latitude: 41.8781, longitude: -87.6298 },
      { county: 'DuPage', primaryType: 'Single-Family', properties: 43, medianPriceUsd: 438000, avgLivingAreaSqft: 2340, latitude: 41.8244, longitude: -88.084 },
    ],
  },
  {
    state: 'CO',
    stateName: 'Colorado',
    region: 'West',
    properties: 105,
    transactions: 181,
    medianPriceUsd: 554000,
    primaryCounty: 'Denver',
    latitude: 39.7392,
    longitude: -104.9903,
    counties: [
      { county: 'Denver', primaryType: 'Townhouse', properties: 61, medianPriceUsd: 565000, avgLivingAreaSqft: 1880, latitude: 39.7392, longitude: -104.9903 },
      { county: 'Boulder', primaryType: 'Single-Family', properties: 44, medianPriceUsd: 710000, avgLivingAreaSqft: 2280, latitude: 40.015, longitude: -105.2705 },
    ],
  },
  {
    state: 'NC',
    stateName: 'North Carolina',
    region: 'South',
    properties: 95,
    transactions: 164,
    medianPriceUsd: 396000,
    primaryCounty: 'Wake',
    latitude: 35.7796,
    longitude: -78.6382,
    counties: [
      { county: 'Wake', primaryType: 'Single-Family', properties: 54, medianPriceUsd: 425000, avgLivingAreaSqft: 2310, latitude: 35.7796, longitude: -78.6382 },
      { county: 'Mecklenburg', primaryType: 'Townhouse', properties: 41, medianPriceUsd: 382000, avgLivingAreaSqft: 1940, latitude: 35.2271, longitude: -80.8431 },
    ],
  },
  {
    state: 'GA',
    stateName: 'Georgia',
    region: 'South',
    properties: 85,
    transactions: 145,
    medianPriceUsd: 374000,
    primaryCounty: 'Fulton',
    latitude: 33.749,
    longitude: -84.388,
    counties: [
      { county: 'Fulton', primaryType: 'Single-Family', properties: 53, medianPriceUsd: 418000, avgLivingAreaSqft: 2290, latitude: 33.749, longitude: -84.388 },
      { county: 'Cobb', primaryType: 'Single-Family', properties: 32, medianPriceUsd: 354000, avgLivingAreaSqft: 2140, latitude: 33.9526, longitude: -84.5499 },
    ],
  },
  {
    state: 'AZ',
    stateName: 'Arizona',
    region: 'West',
    properties: 70,
    transactions: 120,
    medianPriceUsd: 432000,
    primaryCounty: 'Maricopa',
    latitude: 33.4484,
    longitude: -112.074,
    counties: [
      { county: 'Maricopa', primaryType: 'Single-Family', properties: 49, medianPriceUsd: 458000, avgLivingAreaSqft: 2180, latitude: 33.4484, longitude: -112.074 },
      { county: 'Pima', primaryType: 'Single-Family', properties: 21, medianPriceUsd: 365000, avgLivingAreaSqft: 1920, latitude: 32.2226, longitude: -110.9747 },
    ],
  },
  {
    state: 'VA',
    stateName: 'Virginia',
    region: 'South',
    properties: 60,
    transactions: 102,
    medianPriceUsd: 498000,
    primaryCounty: 'Fairfax',
    latitude: 38.8462,
    longitude: -77.3064,
    counties: [
      { county: 'Fairfax', primaryType: 'Townhouse', properties: 38, medianPriceUsd: 595000, avgLivingAreaSqft: 2160, latitude: 38.8462, longitude: -77.3064 },
      { county: 'Henrico', primaryType: 'Single-Family', properties: 22, medianPriceUsd: 378000, avgLivingAreaSqft: 2050, latitude: 37.5407, longitude: -77.436 },
    ],
  },
  {
    state: 'MA',
    stateName: 'Massachusetts',
    region: 'Northeast',
    properties: 55,
    transactions: 94,
    medianPriceUsd: 689000,
    primaryCounty: 'Suffolk',
    latitude: 42.3601,
    longitude: -71.0589,
    counties: [
      { county: 'Suffolk', primaryType: 'Condominium', properties: 34, medianPriceUsd: 735000, avgLivingAreaSqft: 1490, latitude: 42.3601, longitude: -71.0589 },
      { county: 'Middlesex', primaryType: 'Single-Family', properties: 21, medianPriceUsd: 665000, avgLivingAreaSqft: 2190, latitude: 42.3736, longitude: -71.1097 },
    ],
  },
];

export interface PriceBracketItem {
  bracket: string;
  transactions: number;
  sharePercent: number;
}

export const SYNTHETIC_PRICE_DISTRIBUTION: PriceBracketItem[] = [
  { bracket: '<$250k', transactions: 248, sharePercent: 9.5 },
  { bracket: '$250k–$400k', transactions: 614, sharePercent: 23.5 },
  { bracket: '$400k–$550k', transactions: 692, sharePercent: 26.5 },
  { bracket: '$550k–$750k', transactions: 549, sharePercent: 21.0 },
  { bracket: '$750k–$1.0M', transactions: 314, sharePercent: 12.0 },
  { bracket: '$1.0M+', transactions: 197, sharePercent: 7.5 },
];

export interface ModelEvaluationMetric {
  id: 'random_forest' | 'linear_regression';
  name: string;
  maeUsd: number;
  rmseUsd: number;
  r2: number;
  summary: string;
  strengths: string[];
  limitations: string[];
}

export const MODEL_EVALUATION_METRICS: ModelEvaluationMetric[] = [
  {
    id: 'random_forest',
    name: 'Random Forest',
    maeUsd: 169415.66,
    rmseUsd: 258550.52,
    r2: 0.7705,
    summary:
      'An ensemble of decision trees trained across randomized data and feature subsets to capture non-linear pricing interactions between geography, interior living area, and property condition.',
    strengths: [
      'Lower Mean Absolute Error ($169,415.66) on the synthetic holdout split, producing tighter typical point estimates across mainstream price tiers.',
      'Captures interaction effects between coordinates, property type, and home age without manual polynomial tuning.',
      'Resilient to skewed lot sizes and atypical property dimensions.',
    ],
    limitations: [
      'Higher RMSE ($258,550.52) indicates larger squared errors on upper-tier luxury outliers in the synthetic dataset.',
      'Cannot extrapolate smoothly beyond price boundaries observed during training.',
    ],
  },
  {
    id: 'linear_regression',
    name: 'Linear Regression',
    maeUsd: 183975.34,
    rmseUsd: 249489.92,
    r2: 0.7863,
    summary:
      'A transparent statistical baseline that estimates property value as a weighted additive combination of structural dimensions, location indicators, condition, and sale period.',
    strengths: [
      'Higher R² (0.7863) and lower RMSE ($249,489.92) on the synthetic test split, accounting for slightly more overall price variance.',
      'Directly interpretable coefficients linking each square foot, room, or condition tier to estimated value.',
      'Fast, deterministic evaluation suitable for clear baseline comparisons.',
    ],
    limitations: [
      'Higher MAE ($183,975.34) shows wider typical errors when pricing dynamics vary sharply across neighborhoods.',
      'Assumes additive linear effects unless explicit interaction features are supplied.',
    ],
  },
];

export interface SamplePreset {
  id: string;
  label: string;
  subtitle: string;
  values: ValuationFormValues;
}

export const SAMPLE_PROPERTY_PRESETS: SamplePreset[] = [
  {
    id: 'austin_sfh',
    label: 'Austin Single-Family',
    subtitle: '2,450 sqft · Travis County, TX',
    values: {
      living_area_sqft: '2450',
      lot_size_sqft: '7800',
      bedrooms: '4',
      bathrooms: '3',
      year_built: '2016',
      garage_spaces: '2',
      latitude: '30.2672',
      longitude: '-97.7431',
      sale_year: '2026',
      sale_month: '6',
      property_type: 'Single-Family',
      state: 'TX',
      county: 'Travis',
      condition: 'Good',
    },
  },
  {
    id: 'seattle_condo',
    label: 'Seattle Condominium',
    subtitle: '1,320 sqft · King County, WA',
    values: {
      living_area_sqft: '1320',
      lot_size_sqft: '0',
      bedrooms: '2',
      bathrooms: '2',
      year_built: '2019',
      garage_spaces: '1',
      latitude: '47.6062',
      longitude: '-122.3321',
      sale_year: '2026',
      sale_month: '9',
      property_type: 'Condominium',
      state: 'WA',
      county: 'King',
      condition: 'Excellent',
    },
  },
  {
    id: 'denver_townhouse',
    label: 'Denver Townhouse',
    subtitle: '1,880 sqft · Denver County, CO',
    values: {
      living_area_sqft: '1880',
      lot_size_sqft: '2400',
      bedrooms: '3',
      bathrooms: '2.5',
      year_built: '2011',
      garage_spaces: '2',
      latitude: '39.7392',
      longitude: '-104.9903',
      sale_year: '2026',
      sale_month: '4',
      property_type: 'Townhouse',
      state: 'CO',
      county: 'Denver',
      condition: 'Average',
    },
  },
];

export const EMPTY_VALUATION_FORM: ValuationFormValues = {
  living_area_sqft: '',
  lot_size_sqft: '',
  bedrooms: '',
  bathrooms: '',
  year_built: '',
  garage_spaces: '',
  latitude: '',
  longitude: '',
  sale_year: '2026',
  sale_month: '12',
  property_type: 'Single-Family',
  state: 'TX',
  county: '',
  condition: 'Good',
};

export interface MarketInsightArticle {
  id: string;
  category: string;
  dateLabel: string;
  title: string;
  excerpt: string;
  targetState: string;
}

export const SYNTHETIC_MARKET_INSIGHTS: MarketInsightArticle[] = [
  {
    id: 'sfh_share',
    category: 'Residential Segments · Synthetic Demo',
    dateLabel: 'Q4 Demonstration Brief',
    title: 'Single-Family Homes Represent 56% of Demonstration Valuations',
    excerpt:
      'Within our 1,500-property synthetic corpus, detached single-family residences lead activity across suburban Texas, California, and North Carolina counties.',
    targetState: 'TX',
  },
  {
    id: 'coastal_condo',
    category: 'Urban Living · Synthetic Demo',
    dateLabel: 'Q4 Demonstration Brief',
    title: 'How Location Coordinates Shape Coastal Condominium Estimates',
    excerpt:
      'High-density condominium markets in King County, Suffolk County, and Miami-Dade demonstrate stronger sensitivity to latitude/longitude proximity than lot size.',
    targetState: 'WA',
  },
  {
    id: 'condition_spread',
    category: 'Property Condition · Synthetic Demo',
    dateLabel: 'Q4 Demonstration Brief',
    title: 'Assessing Interior Condition Tiers Alongside Construction Vintage',
    excerpt:
      'Updated homes built prior to 2000 frequently narrow the valuation gap with newer construction when condition ratings move from Fair to Good or Excellent.',
    targetState: 'CO',
  },
];

export const CLIENT_FAQS = [
  {
    question: 'How does EstateValue calculate an estimated property value?',
    answer:
      'When you submit property details—such as living area, lot size, bedrooms, bathrooms, year built, condition, and geographic coordinates—our frontend sends a structured request to our FastAPI machine learning valuation service to generate an estimated USD value.',
  },
  {
    question: 'Is an EstateValue estimate a substitute for a licensed home appraisal?',
    answer:
      'No. Automated valuation models are informational tools designed to help homeowners, buyers, and analysts understand market positioning. They do not inspect interior renovations, easements, or hyper-local street conditions and should never replace a certified appraisal.',
  },
  {
    question: 'Why does the site reference a synthetic demonstration dataset?',
    answer:
      'To showcase market exploration charts and model benchmarks transparently without exposing proprietary MLS records, our Explore Markets views and About Us evaluation metrics use a 1,500-property / 2,614-transaction synthetic demonstration dataset.',
  },
  {
    question: 'What happens if the live prediction backend is not connected?',
    answer:
      'If VITE_API_BASE_URL is unset or the FastAPI backend is unreachable, EstateValue displays a clear connection error rather than inventing a real prediction. For interface walkthroughs, you can optionally switch on Demonstration Preview Mode, which clearly labels all outputs as non-production UI previews.',
  },
  {
    question: 'What property types are supported?',
    answer:
      'EstateValue supports Single-Family homes, Condominiums, Townhouses, and Multi-Family residential properties across all 50 US states and Washington, D.C.',
  },
] as const;
