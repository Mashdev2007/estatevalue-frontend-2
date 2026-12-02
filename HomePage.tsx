import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PropertyImage } from '../components/PropertyImage';
import {
  BRAND_ASSETS,
  CLIENT_FAQS,
  PROPERTY_TYPE_OPTIONS,
  SYNTHETIC_MARKET_INSIGHTS,
  SYNTHETIC_STATE_DISTRIBUTION,
  US_STATES,
} from '../data/syntheticDataset';
import type { NavSection, PropertyType } from '../types/valuation';

interface HomePageProps {
  onNavigate: (section: NavSection) => void;
  onStartEstimateFromSearch: (params: {
    state: string;
    county: string;
    propertyType: PropertyType;
  }) => void;
  onExploreStateMarket: (stateCode: string) => void;
}

const FEATURED_MARKETS = [
  {
    stateCode: 'TX',
    regionLabel: 'Travis County · Texas',
    title: 'Suburban Single-Family Markets',
    description:
      'Explore lot sizes, living area benchmarks, and synthetic pricing trends across fast-growing Texas metro counties.',
    image: BRAND_ASSETS.suburbanCraftsman,
    alt: 'Contemporary American suburban single-family residence in stone and cedar siding',
  },
  {
    stateCode: 'WA',
    regionLabel: 'King County · Washington',
    title: 'Coastal & Urban Condominiums',
    description:
      'Review how geographic coordinates, square footage, and condition shape Pacific Northwest condominium valuations.',
    image: BRAND_ASSETS.coastalCondo,
    alt: 'Modern upscale coastal condominiums with private balconies and landscaped courtyard',
  },
  {
    stateCode: 'NY',
    regionLabel: 'Kings & Westchester · New York',
    title: 'Historic Townhouse Corridors',
    description:
      'Examine multi-story townhome and single-family valuation patterns across Northeast residential neighborhoods.',
    image: BRAND_ASSETS.brickTownhouse,
    alt: 'Classic American brick townhouses along a tree-lined residential street',
  },
] as const;

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

export function HomePage({
  onNavigate,
  onStartEstimateFromSearch,
  onExploreStateMarket,
}: HomePageProps) {
  const [searchState, setSearchState] = useState<string>('TX');
  const [searchCounty, setSearchCounty] = useState<string>('Travis');
  const [searchPropertyType, setSearchPropertyType] =
    useState<PropertyType>('Single-Family');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleHeroSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    onStartEstimateFromSearch({
      state: searchState,
      county: searchCounty.trim(),
      propertyType: searchPropertyType,
    });
  };

  return (
    <div>
      {/* 1. Full-Width Residential Photography Hero + Property Search Panel */}
      <section className="relative overflow-hidden bg-[#0B1B36]">
        <div className="absolute inset-0">
          <PropertyImage
            src={BRAND_ASSETS.heroHome}
            alt="Upscale modern American residential home at golden hour with warm interior light"
            className="w-full h-full object-cover object-center"
            fallbackTitle="EstateValue Residential Valuation"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1B36]/90 via-[#0B1B36]/72 to-[#0B1B36]/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl space-y-6"
          >
            <p className="text-sm font-medium text-blue-200 tracking-wide">
              US Residential Property Valuation Platform
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.1] text-balance">
              Discover What Your Property Is Really Worth.
            </h1>
            <p className="text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
              Explore property insights and get an estimated property value using our
              data-driven valuation technology.
            </p>
          </motion.div>

          {/* Property Search Panel */}
          <motion.form
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            onSubmit={handleHeroSearchSubmit}
            className="mt-10 max-w-4xl rounded-2xl bg-white p-4 sm:p-5 shadow-xl border border-slate-200/80"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-state"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  State
                </label>
                <select
                  id="hero-state"
                  value={searchState}
                  onChange={(e) => setSearchState(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  {US_STATES.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.code} — {st.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-4">
                <label
                  htmlFor="hero-county"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  County
                </label>
                <div className="relative">
                  <MapPin
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-county"
                    type="text"
                    placeholder="Enter county (e.g. Travis)"
                    value={searchCounty}
                    onChange={(e) => setSearchCounty(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="lg:col-span-3">
                <label
                  htmlFor="hero-property-type"
                  className="block text-xs font-semibold text-slate-600 mb-1.5"
                >
                  Property type
                </label>
                <select
                  id="hero-property-type"
                  value={searchPropertyType}
                  onChange={(e) =>
                    setSearchPropertyType(e.target.value as PropertyType)
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                >
                  {PROPERTY_TYPE_OPTIONS.map((typeOption) => (
                    <option key={typeOption} value={typeOption}>
                      {typeOption}
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Get Estimate</span>
                </button>
              </div>
            </div>
          </motion.form>
        </div>
      </section>

      {/* 2. How Our Valuation Works (3 Simple Steps) */}
      <section className="py-20 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Simple Three-Step Process
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36] text-balance">
              How Our Valuation Works
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Move from basic property details to a structured, transparent residential
              valuation report in three guided steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-7 space-y-3">
              <p className="font-mono-tabular text-sm font-semibold text-[#1D4ED8]">
                01. Share Property Details
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0B1B36]">
                Describe Your Home &amp; Location
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Enter living area, lot size, bedrooms, bathrooms, construction year,
                property condition, and US county coordinates in our guided form.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-7 space-y-3">
              <p className="font-mono-tabular text-sm font-semibold text-[#1D4ED8]">
                02. Valuation Analysis
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0B1B36]">
                Structured Model Evaluation
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Your property profile is transmitted securely to our FastAPI valuation
                service, where trained regression models assess structural and geographic factors.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#FAF9F6] p-7 space-y-3">
              <p className="font-mono-tabular text-sm font-semibold text-[#1D4ED8]">
                03. Review Your Report
              </p>
              <h3 className="font-display text-xl font-semibold text-[#0B1B36]">
                Clear Estimate &amp; Limitations
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Receive an estimated property value in USD alongside the exact model used,
                submitted property summary, model caveats, and a downloadable report.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose EstateValue (2-Column Editorial Split with Interior Photography) */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-slate-200 bg-white min-h-80">
              <PropertyImage
                src={BRAND_ASSETS.interiorLiving}
                alt="Bright modern American home living room with white oak floors and tall windows"
                className="w-full h-full object-cover"
                fallbackTitle="EstateValue Interior Standards"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-[#1D4ED8]">
                  Why Choose EstateValue
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36] text-balance">
                  Built for Clarity, Not Guesswork
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Many online home estimates hide how numbers are produced. EstateValue pairs
                  modern residential valuation models with straightforward disclosures so
                  clients know exactly what drives each estimate.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-200">
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[#0B1B36]">
                    Transparent Methodology
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Every report names the exact pricing model used and outlines known data
                    limitations clearly.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[#0B1B36]">
                    Nationwide US Support
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Supports Single-Family, Condominium, Townhouse, and Multi-Family homes
                    across all 50 states and D.C.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[#0B1B36]">
                    Honest Data Labeling
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Demonstration market views and preview outputs are always explicitly
                    distinguished from live backend estimates.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[#0B1B36]">
                    Client-Ready Reports
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Export or print a formatted property valuation report for personal
                    planning or client conversations.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('valuation')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1B36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#173766] transition-colors whitespace-nowrap"
                >
                  <span>Start a Property Valuation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Property Valuation Methodology */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Valuation Foundations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36] text-balance">
                Property Valuation Methodology
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Our platform bridges traditional real estate appraisal principles with
                modern machine learning evaluation.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1B36] hover:bg-slate-50 transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Read Full Methodology</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#0B1B36]">
                Sales Comparison Principles
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Considers how physical characteristics—living area, bedrooms, bathrooms,
                and property type—benchmark against regional residential transactions.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#0B1B36]">
                Cost &amp; Condition Factors
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Accounts for construction year, lot footprint, garage capacity, and
                owner-reported property condition from Poor to Excellent.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="font-display text-lg font-semibold text-[#0B1B36]">
                Machine Learning Models
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Evaluates Random Forest ensembles and Linear Regression baselines to capture
                both non-linear spatial effects and interpretable linear pricing drivers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Explore US Property Markets (Featured Photography Showcase) */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Regional Market Explorer · Synthetic Demonstration Data
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36] text-balance">
                Explore US Property Markets
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Browse state and county residential profiles from our synthetic
                demonstration market dataset before running your estimate.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('markets')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1B36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#173766] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>Explore All Markets</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURED_MARKETS.map((market) => {
              const stateStats = SYNTHETIC_STATE_DISTRIBUTION.find(
                (s) => s.state === market.stateCode,
              );
              return (
                <article
                  key={market.stateCode}
                  className="group rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                      <PropertyImage
                        src={market.image}
                        alt={market.alt}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackTitle={market.title}
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <p className="text-xs font-medium text-slate-500">
                        {market.regionLabel}
                        {stateStats
                          ? ` · Synthetic Median ${usdFormatter.format(stateStats.medianPriceUsd)}`
                          : ''}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#0B1B36]">
                        {market.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {market.description}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onExploreStateMarket(market.stateCode)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#0B1B36] transition-colors"
                    >
                      <span>View {market.stateCode} Market Profile</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Latest Market Insights */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Research &amp; Perspectives · Synthetic Demonstration Briefs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36] text-balance">
              Latest Market Insights
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SYNTHETIC_MARKET_INSIGHTS.map((article) => (
              <article
                key={article.id}
                className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <p className="text-xs text-slate-500">
                    {article.category} · {article.dateLabel}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#0B1B36] leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {article.excerpt}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onExploreStateMarket(article.targetState)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:text-[#0B1B36] transition-colors"
                  >
                    <span>Inspect {article.targetState} Market Data</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client FAQ Section */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <p className="text-sm font-semibold text-[#1D4ED8]">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36]">
              Common Client Questions
            </h2>
            <p className="text-base text-slate-600">
              Clear answers on how EstateValue estimates residential values and handles
              synthetic demonstration data.
            </p>
          </div>

          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white overflow-hidden">
            {CLIENT_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="font-display text-base font-semibold text-[#0B1B36]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-3">
              <ShieldCheck
                className="h-5 w-5 text-[#1D4ED8] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-0.5 text-sm">
                <p className="font-semibold text-[#0B1B36]">
                  Have a question about a specific property or API deployment?
                </p>
                <p className="text-slate-600">
                  Reach our team directly through the EstateValue enquiry page.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center rounded-lg bg-[#0B1B36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#173766] transition-colors whitespace-nowrap shrink-0"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
