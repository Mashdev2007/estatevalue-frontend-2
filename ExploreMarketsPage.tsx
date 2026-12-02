import { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SyntheticNotice } from '../components/SyntheticNotice';
import {
  SYNTHETIC_DATASET_STATS,
  SYNTHETIC_PRICE_DISTRIBUTION,
  SYNTHETIC_PROPERTY_TYPE_DISTRIBUTION,
  SYNTHETIC_STATE_DISTRIBUTION,
} from '../data/syntheticDataset';
import type { PropertyType } from '../types/valuation';

interface ExploreMarketsPageProps {
  selectedStateCode: string;
  onSelectStateCode: (code: string) => void;
  onStartCountyEstimate: (params: {
    state: string;
    county: string;
    propertyType: PropertyType;
    latitude: number;
    longitude: number;
  }) => void;
}

interface UsTileCell {
  code: string;
  name: string;
  col: number;
  row: number;
}

// Clean geographic tile grid of the 50 US states + DC (12 cols x 8 rows)
const US_TILE_MAP: UsTileCell[] = [
  { code: 'AK', name: 'Alaska', col: 1, row: 1 },
  { code: 'ME', name: 'Maine', col: 12, row: 1 },
  { code: 'VT', name: 'Vermont', col: 10, row: 2 },
  { code: 'NH', name: 'New Hampshire', col: 11, row: 2 },
  { code: 'WA', name: 'Washington', col: 2, row: 2 },
  { code: 'ID', name: 'Idaho', col: 3, row: 2 },
  { code: 'MT', name: 'Montana', col: 4, row: 2 },
  { code: 'ND', name: 'North Dakota', col: 5, row: 2 },
  { code: 'MN', name: 'Minnesota', col: 6, row: 2 },
  { code: 'WI', name: 'Wisconsin', col: 7, row: 2 },
  { code: 'MI', name: 'Michigan', col: 8, row: 2 },
  { code: 'NY', name: 'New York', col: 10, row: 3 },
  { code: 'MA', name: 'Massachusetts', col: 11, row: 3 },
  { code: 'RI', name: 'Rhode Island', col: 12, row: 3 },
  { code: 'OR', name: 'Oregon', col: 2, row: 3 },
  { code: 'NV', name: 'Nevada', col: 3, row: 3 },
  { code: 'WY', name: 'Wyoming', col: 4, row: 3 },
  { code: 'SD', name: 'South Dakota', col: 5, row: 3 },
  { code: 'IA', name: 'Iowa', col: 6, row: 3 },
  { code: 'IL', name: 'Illinois', col: 7, row: 3 },
  { code: 'IN', name: 'Indiana', col: 8, row: 3 },
  { code: 'OH', name: 'Ohio', col: 9, row: 3 },
  { code: 'PA', name: 'Pennsylvania', col: 10, row: 4 },
  { code: 'NJ', name: 'New Jersey', col: 11, row: 4 },
  { code: 'CT', name: 'Connecticut', col: 12, row: 4 },
  { code: 'CA', name: 'California', col: 2, row: 4 },
  { code: 'UT', name: 'Utah', col: 3, row: 4 },
  { code: 'CO', name: 'Colorado', col: 4, row: 4 },
  { code: 'NE', name: 'Nebraska', col: 5, row: 4 },
  { code: 'MO', name: 'Missouri', col: 6, row: 4 },
  { code: 'KY', name: 'Kentucky', col: 7, row: 4 },
  { code: 'WV', name: 'West Virginia', col: 8, row: 4 },
  { code: 'VA', name: 'Virginia', col: 9, row: 4 },
  { code: 'MD', name: 'Maryland', col: 10, row: 5 },
  { code: 'DE', name: 'Delaware', col: 11, row: 5 },
  { code: 'DC', name: 'District of Columbia', col: 12, row: 5 },
  { code: 'AZ', name: 'Arizona', col: 3, row: 5 },
  { code: 'NM', name: 'New Mexico', col: 4, row: 5 },
  { code: 'KS', name: 'Kansas', col: 5, row: 5 },
  { code: 'AR', name: 'Arkansas', col: 6, row: 5 },
  { code: 'TN', name: 'Tennessee', col: 7, row: 5 },
  { code: 'NC', name: 'North Carolina', col: 8, row: 5 },
  { code: 'SC', name: 'South Carolina', col: 9, row: 5 },
  { code: 'OK', name: 'Oklahoma', col: 5, row: 6 },
  { code: 'LA', name: 'Louisiana', col: 6, row: 6 },
  { code: 'MS', name: 'Mississippi', col: 7, row: 6 },
  { code: 'AL', name: 'Alabama', col: 8, row: 6 },
  { code: 'GA', name: 'Georgia', col: 9, row: 6 },
  { code: 'HI', name: 'Hawaii', col: 1, row: 7 },
  { code: 'TX', name: 'Texas', col: 5, row: 7 },
  { code: 'FL', name: 'Florida', col: 10, row: 7 },
];

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const NAVY_SHADES = ['#0B1B36', '#163A70', '#1D4ED8', '#60A5FA'];

export function ExploreMarketsPage({
  selectedStateCode,
  onSelectStateCode,
  onStartCountyEstimate,
}: ExploreMarketsPageProps) {
  const [regionFilter, setRegionFilter] = useState<
    'All' | 'West' | 'South' | 'Northeast' | 'Midwest'
  >('All');

  const activeState =
    SYNTHETIC_STATE_DISTRIBUTION.find((s) => s.state === selectedStateCode) ??
    SYNTHETIC_STATE_DISTRIBUTION[0];

  const filteredStates =
    regionFilter === 'All'
      ? SYNTHETIC_STATE_DISTRIBUTION
      : SYNTHETIC_STATE_DISTRIBUTION.filter((s) => s.region === regionFilter);

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14 space-y-4">
          <p className="text-sm font-semibold text-[#1D4ED8]">
            US Regional Market Explorer · Synthetic Demonstration Dataset
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36] text-balance">
            Explore US State &amp; County Markets
          </h1>
          <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
            Inspect synthetic residential distributions across 12 US states (
            {SYNTHETIC_DATASET_STATS.totalProperties.toLocaleString('en-US')} properties
            and {SYNTHETIC_DATASET_STATS.totalTransactionRecords.toLocaleString('en-US')}{' '}
            transaction records). Select any highlighted state on the map to view county
            profiles or launch an estimate.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <SyntheticNotice
          title="Synthetic Demonstration Data Notice"
          message="All state maps, county summaries, median values, and distribution charts below are generated from a synthetic demonstration dataset (1,500 properties and 2,614 transaction records) and do not represent live MLS market prices."
        />

        {/* Interactive US State Map + Selected State & County Spotlight */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-semibold text-[#0B1B36]">
                  US Regional Market Map
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Highlighted states contain synthetic demonstration county benchmarks. Click a state to inspect.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-[#0B1B36]" />
                  <span>Selected</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-xs bg-blue-100 border border-blue-300" />
                  <span>Demo Coverage</span>
                </span>
              </div>
            </div>

            {/* Clean Interactive US Cartogram Grid Map */}
            <div className="overflow-x-auto pb-2">
              <div
                className="grid gap-1.5 min-w-[540px]"
                style={{
                  gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
                  gridTemplateRows: 'repeat(7, minmax(0, 1fr))',
                }}
                role="group"
                aria-label="Interactive US State Map"
              >
                {US_TILE_MAP.map((tile) => {
                  const demoState = SYNTHETIC_STATE_DISTRIBUTION.find(
                    (s) => s.state === tile.code,
                  );
                  const isSelected = activeState.state === tile.code;

                  if (!demoState) {
                    return (
                      <div
                        key={tile.code}
                        style={{ gridColumn: tile.col, gridRow: tile.row }}
                        title={`${tile.name} (Supported in Property Valuation form)`}
                        className="aspect-square flex items-center justify-center rounded-md border border-slate-200/70 bg-slate-50 text-[11px] font-medium text-slate-400 select-none"
                      >
                        {tile.code}
                      </div>
                    );
                  }

                  return (
                    <button
                      key={tile.code}
                      type="button"
                      onClick={() => onSelectStateCode(tile.code)}
                      style={{ gridColumn: tile.col, gridRow: tile.row }}
                      title={`${demoState.stateName} — ${demoState.properties} synthetic properties`}
                      className={`aspect-square flex items-center justify-center rounded-md text-[11px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                        isSelected
                          ? 'bg-[#0B1B36] text-white shadow-xs'
                          : 'bg-blue-100 text-[#0B1B36] border border-blue-300 hover:bg-blue-200'
                      }`}
                    >
                      {tile.code}
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="text-xs text-slate-500">
              Note: All 50 US states and D.C. are supported in the Property Valuation form; the 12 highlighted states include synthetic county distributions.
            </p>
          </div>

          {/* Selected State & County Breakdown */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-medium text-[#1D4ED8]">
                    {activeState.region} Region · Synthetic Profile
                  </p>
                  <h2 className="font-display text-2xl font-bold text-[#0B1B36] mt-0.5">
                    {activeState.stateName} ({activeState.state})
                  </h2>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Synthetic Median</p>
                  <p className="font-mono-tabular text-xl font-bold text-[#0B1B36]">
                    {usdFormatter.format(activeState.medianPriceUsd)}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5">
                  <p className="text-xs text-slate-500">Synthetic Properties</p>
                  <p className="font-mono-tabular text-lg font-semibold text-[#0B1B36] mt-0.5">
                    {activeState.properties.toLocaleString('en-US')}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-[#FAF9F6] p-3.5">
                  <p className="text-xs text-slate-500">Synthetic Transactions</p>
                  <p className="font-mono-tabular text-lg font-semibold text-[#0B1B36] mt-0.5">
                    {activeState.transactions.toLocaleString('en-US')}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="text-xs font-semibold text-slate-700">
                  County Synthetic Benchmarks
                </h3>
                <div className="divide-y divide-slate-200 rounded-xl border border-slate-200">
                  {activeState.counties.map((county) => (
                    <div
                      key={county.county}
                      className="p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <p className="text-sm font-semibold text-[#0B1B36] flex items-center gap-1.5">
                          <MapPin
                            className="h-3.5 w-3.5 text-[#1D4ED8]"
                            aria-hidden="true"
                          />
                          <span>{county.county} County</span>
                        </p>
                        <p className="text-xs text-slate-500">
                          {county.primaryType} · {county.avgLivingAreaSqft.toLocaleString('en-US')} avg sqft ·{' '}
                          <span className="font-mono-tabular font-medium text-slate-700">
                            {usdFormatter.format(county.medianPriceUsd)}
                          </span>
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onStartCountyEstimate({
                            state: activeState.state,
                            county: county.county,
                            propertyType: county.primaryType,
                            latitude: county.latitude,
                            longitude: county.longitude,
                          })
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#0B1B36] hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Estimate</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Charts Row: Property Types & Price Brackets */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0B1B36]">
                Property-Type Distribution
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Synthetic demonstration dataset (1,500 properties across 4 residential types)
              </p>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={SYNTHETIC_PROPERTY_TYPE_DISTRIBUTION}
                  margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="type"
                    tick={{ fill: '#475569', fontSize: 12 }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#475569', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: '#EFF6FF' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [
                      `${Number(value ?? 0).toLocaleString('en-US')} synthetic properties`,
                      'Count',
                    ]}
                  />
                  <Bar dataKey="properties" radius={[6, 6, 0, 0]} maxBarSize={60}>
                    {SYNTHETIC_PROPERTY_TYPE_DISTRIBUTION.map((entry, idx) => (
                      <Cell
                        key={entry.type}
                        fill={NAVY_SHADES[idx % NAVY_SHADES.length]}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0B1B36]">
                Transaction Price Distribution
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Synthetic demonstration dataset (2,614 historical transaction records)
              </p>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={SYNTHETIC_PRICE_DISTRIBUTION}
                  margin={{ top: 10, right: 16, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="bracket"
                    tick={{ fill: '#475569', fontSize: 11 }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#475569', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: '#EFF6FF' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value) => [
                      `${Number(value ?? 0).toLocaleString('en-US')} synthetic transactions`,
                      'Transactions',
                    ]}
                  />
                  <Bar
                    dataKey="transactions"
                    fill="#1D4ED8"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={52}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* Regional State Directory Table */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold text-[#0B1B36]">
                State-Wise Synthetic Market Summaries
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Filter by US Census region · Click any state row to inspect counties above
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-1">
              {(['All', 'West', 'South', 'Northeast', 'Midwest'] as const).map(
                (region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setRegionFilter(region)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                      regionFilter === region
                        ? 'bg-white text-[#0B1B36] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {region}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs font-medium text-slate-500">
                  <th className="py-2.5 pr-4">State</th>
                  <th className="py-2.5 px-3">Region</th>
                  <th className="py-2.5 px-3">Featured County</th>
                  <th className="py-2.5 px-3 text-right">Synthetic Properties</th>
                  <th className="py-2.5 px-3 text-right">Synthetic Transactions</th>
                  <th className="py-2.5 pl-3 text-right">Synthetic Median Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredStates.map((st) => {
                  const isSelected = st.state === activeState.state;
                  return (
                    <tr
                      key={st.state}
                      onClick={() => onSelectStateCode(st.state)}
                      className={`cursor-pointer transition-colors ${
                        isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <td className="py-3 pr-4 font-semibold text-[#0B1B36]">
                        {st.stateName} ({st.state})
                      </td>
                      <td className="py-3 px-3 text-slate-600">{st.region}</td>
                      <td className="py-3 px-3 text-slate-700">
                        {st.primaryCounty} County
                      </td>
                      <td className="py-3 px-3 text-right font-mono-tabular text-slate-700">
                        {st.properties.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 px-3 text-right font-mono-tabular text-slate-700">
                        {st.transactions.toLocaleString('en-US')}
                      </td>
                      <td className="py-3 pl-3 text-right font-mono-tabular font-semibold text-[#0B1B36]">
                        {usdFormatter.format(st.medianPriceUsd)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
