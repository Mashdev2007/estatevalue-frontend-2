import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { PropertyImage } from '../components/PropertyImage';
import { SyntheticNotice } from '../components/SyntheticNotice';
import {
  BRAND_ASSETS,
  MODEL_EVALUATION_METRICS,
} from '../data/syntheticDataset';
import type { NavSection } from '../types/valuation';

interface AboutUsPageProps {
  onNavigate: (section: NavSection) => void;
}

const ERROR_COMPARISON_DATA = [
  {
    metric: 'MAE (Mean Absolute Error)',
    'Random Forest': 169415.66,
    'Linear Regression': 183975.34,
  },
  {
    metric: 'RMSE (Root Mean Squared Error)',
    'Random Forest': 258550.52,
    'Linear Regression': 249489.92,
  },
];

export function AboutUsPage({ onNavigate }: AboutUsPageProps) {
  return (
    <div className="bg-white min-h-screen">
      {/* Intro Hero Split */}
      <section className="bg-[#FAF9F6] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-center space-y-5"
            >
              <p className="text-sm font-semibold text-[#1D4ED8]">
                About EstateValue &amp; Valuation Methodology
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0B1B36] text-balance">
                Principled Real Estate Valuation, Explained Plainly
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                EstateValue combines classical residential appraisal principles with
                modern machine learning regression models—while remaining upfront about
                how estimates are produced and where automated data has limits.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('valuation')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1B36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#173766] transition-colors whitespace-nowrap"
                >
                  <span>Try Property Valuation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1B36] hover:bg-slate-50 transition-colors whitespace-nowrap"
                >
                  Speak with Our Team
                </button>
              </div>
            </motion.div>

            <div className="lg:col-span-5 overflow-hidden rounded-2xl border border-slate-200 bg-white min-h-72">
              <PropertyImage
                src={BRAND_ASSETS.interiorLiving}
                alt="Refined American residential living space with natural daylight"
                className="w-full h-full object-cover"
                fallbackTitle="EstateValue Valuation Philosophy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Valuation Pillars */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Appraisal &amp; Modeling Foundations
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B1B36]">
              How Residential Properties Are Valued
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Modern property valuation draws from three complementary perspectives:
              comparable market evidence, physical replacement cost, and statistical
              machine learning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <article className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-7 space-y-3">
              <p className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                01. Classical Approach
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0B1B36]">
                Sales Comparison Approach
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                The sales comparison approach estimates value by analyzing recent sales
                of similar homes in the same market area and adjusting for differences in
                living area, lot size, bedrooms, bathrooms, and condition. When actual
                comparable sales are returned by our backend, EstateValue presents them
                directly in the valuation report.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-7 space-y-3">
              <p className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                02. Physical Valuation
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0B1B36]">
                Cost Approach
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                The cost approach considers what it would cost to acquire the underlying
                land and construct a functionally equivalent structure today, minus
                physical depreciation from age and condition. Factors such as{' '}
                <span className="font-medium text-slate-800">year built</span>,{' '}
                <span className="font-medium text-slate-800">lot size</span>, and{' '}
                <span className="font-medium text-slate-800">property condition</span>{' '}
                capture these cost and depreciation dynamics.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-[#FAF9F6] p-7 space-y-3">
              <p className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                03. Statistical Estimation
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0B1B36]">
                Machine Learning Valuation
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Machine learning valuation learns pricing relationships across thousands
                of property records simultaneously—combining structural size, spatial
                latitude/longitude coordinates, county jurisdiction, and valuation
                timing to produce consistent point estimates in seconds.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Random Forest & Linear Regression Comparison */}
      <section className="py-16 lg:py-20 bg-[#FAF9F6] border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-3">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Evaluated Algorithms · Synthetic Demonstration Benchmarks
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B1B36]">
              Random Forest &amp; Linear Regression
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              We evaluate both tree-based ensemble learning and classical linear
              regression on our synthetic demonstration dataset to balance non-linear
              accuracy against transparent interpretability.
            </p>
          </div>

          <SyntheticNotice
            tone="warning"
            title="Synthetic Demonstration Benchmark Notice"
            message="The MAE, RMSE, and R² metrics below were measured on a synthetic demonstration dataset (1,500 properties / 2,614 transaction records) and do not establish real-world appraisal accuracy."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {MODEL_EVALUATION_METRICS.map((model) => (
              <article
                key={model.id}
                className="rounded-2xl border border-slate-200 bg-white p-7 space-y-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
                  <h3 className="font-display text-2xl font-bold text-[#0B1B36]">
                    {model.name}
                  </h3>
                  <span className="font-mono-tabular text-sm font-semibold text-[#1D4ED8]">
                    R² {model.r2.toFixed(4)}
                  </span>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {model.summary}
                </p>

                <div className="grid grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-[#FAF9F6] p-4">
                  <div>
                    <p className="text-xs text-slate-500">MAE</p>
                    <p className="font-mono-tabular text-sm font-semibold text-[#0B1B36] mt-0.5">
                      ${model.maeUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">RMSE</p>
                    <p className="font-mono-tabular text-sm font-semibold text-[#0B1B36] mt-0.5">
                      ${model.rmseUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">R² Score</p>
                    <p className="font-mono-tabular text-sm font-semibold text-[#1D4ED8] mt-0.5">
                      {model.r2.toFixed(4)}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-slate-600">
                  {model.strengths.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D4ED8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0B1B36]">
                Synthetic Error Metric Comparison (USD)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Lower MAE and RMSE indicate smaller residual deviations on the synthetic demonstration test set.
              </p>
            </div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={ERROR_COMPARISON_DATA}
                  margin={{ top: 10, right: 16, left: 10, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="metric"
                    tick={{ fill: '#475569', fontSize: 12 }}
                    axisLine={{ stroke: '#CBD5E1' }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: '#475569', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`}
                  />
                  <Tooltip
                    cursor={{ fill: '#EFF6FF' }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                    formatter={(value) =>
                      `$${Number(value ?? 0).toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}`
                    }
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    dataKey="Random Forest"
                    fill="#0B1B36"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={56}
                  />
                  <Bar
                    dataKey="Linear Regression"
                    fill="#2563EB"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={56}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Data Quality and Limitations */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Transparency &amp; Governance
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0B1B36]">
              Data Quality and Limitations
            </h2>
          </div>

          <div className="space-y-4 text-base text-slate-600 leading-relaxed">
            <p>
              Automated residential valuation models depend on the completeness and
              representativeness of the records they learn from. While structured inputs
              like living area, bedroom count, year built, and coordinates provide a
              strong baseline, significant real-world pricing factors remain outside
              tabular datasets.
            </p>
            <ul className="space-y-3 rounded-2xl border border-slate-200 bg-[#FAF9F6] p-6 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0B1B36] shrink-0" />
                <span>
                  <strong className="text-[#0B1B36]">Unobserved Interior Upgrades:</strong>{' '}
                  Custom kitchen remodels, structural additions, or deferred maintenance
                  are only partially reflected by a broad condition rating.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0B1B36] shrink-0" />
                <span>
                  <strong className="text-[#0B1B36]">Micro-Location Nuance:</strong>{' '}
                  Adjacent streets, school zoning lines, cul-de-sac positioning, and
                  scenic views can materially alter sale prices beyond latitude/longitude
                  coordinates alone.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#0B1B36] shrink-0" />
                <span>
                  <strong className="text-[#0B1B36]">Synthetic Demonstration Scope:</strong>{' '}
                  The market profiles and evaluation metrics shown across EstateValue come
                  from a synthetic demonstration dataset and are never presented as
                  real-world valuation guarantees.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
