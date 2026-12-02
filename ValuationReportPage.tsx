import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  FileText,
  FlaskConical,
  Printer,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SyntheticNotice } from '../components/SyntheticNotice';
import type { NavSection, PredictionOutcome } from '../types/valuation';

interface ValuationReportPageProps {
  outcome: PredictionOutcome | null;
  onNavigate: (section: NavSection) => void;
}

const usdFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const usdPreciseFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
});

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function downloadHtmlReport(outcome: PredictionOutcome) {
  const { response, submittedProperty, requestedAtIso, source } = outcome;
  const monthLabel =
    MONTH_NAMES[submittedProperty.sale_month - 1] ??
    String(submittedProperty.sale_month);
  const priceText = usdPreciseFormatter.format(response.predicted_price_usd);
  const isPreview = source === 'ui_preview';

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>EstateValue Property Valuation Report</title>
  <style>
    body { font-family: Arial, sans-serif; color: #0f172a; margin: 40px auto; max-width: 780px; line-height: 1.55; }
    .header { border-bottom: 2px solid #0b1b36; padding-bottom: 16px; margin-bottom: 24px; }
    .brand { font-size: 20px; font-weight: 700; color: #0b1b36; }
    .notice { background: #fef3c7; border: 1px solid #f59e0b; padding: 14px; border-radius: 8px; margin-bottom: 24px; font-size: 13px; }
    .value-box { background: #0b1b36; color: #ffffff; padding: 24px; border-radius: 10px; margin-bottom: 24px; }
    .value-box .label { font-size: 12px; color: #bfdbfe; text-transform: uppercase; letter-spacing: 0.05em; }
    .value-box .amount { font-size: 38px; font-weight: 700; margin: 6px 0; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; margin-bottom: 24px; }
    th, td { border-bottom: 1px solid #e2e8f0; padding: 10px 8px; text-align: left; font-size: 14px; }
    th { color: #475569; font-weight: 600; width: 42%; }
    .footer { font-size: 12px; color: #475569; border-top: 1px solid #cbd5e1; padding-top: 16px; margin-top: 24px; }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">EstateValue — Property Valuation Report</div>
    <div>Generated: ${escapeHtml(new Date(requestedAtIso).toLocaleString('en-US'))}</div>
  </div>
  ${
    isPreview
      ? `<div class="notice"><strong>DEMONSTRATION PREVIEW MODE:</strong> This figure was generated locally for UI layout testing without calling the live FastAPI /predict backend and is not a real model prediction.</div>`
      : ''
  }
  <div class="value-box">
    <div class="label">${isPreview ? 'Simulated Preview Value (USD)' : 'Estimated Property Value (USD)'}</div>
    <div class="amount">${escapeHtml(priceText)}</div>
    <div>${escapeHtml(submittedProperty.property_type)} · ${escapeHtml(submittedProperty.county)} County, ${escapeHtml(submittedProperty.state)}</div>
  </div>
  <h2>Valuation Summary</h2>
  <table>
    <tr><th>Model Used</th><td>${escapeHtml(response.model)}</td></tr>
    <tr><th>Valuation Period</th><td>${escapeHtml(monthLabel)} ${submittedProperty.sale_year}</td></tr>
    <tr><th>Living Area</th><td>${submittedProperty.living_area_sqft.toLocaleString('en-US')} sqft</td></tr>
    <tr><th>Lot Size</th><td>${submittedProperty.lot_size_sqft.toLocaleString('en-US')} sqft</td></tr>
    <tr><th>Bedrooms / Bathrooms</th><td>${submittedProperty.bedrooms} / ${submittedProperty.bathrooms}</td></tr>
    <tr><th>Year Built</th><td>${submittedProperty.year_built}</td></tr>
    <tr><th>Garage Spaces</th><td>${submittedProperty.garage_spaces}</td></tr>
    <tr><th>Property Condition</th><td>${escapeHtml(submittedProperty.condition)}</td></tr>
    <tr><th>Coordinates</th><td>${submittedProperty.latitude.toFixed(4)}, ${submittedProperty.longitude.toFixed(4)}</td></tr>
  </table>
  <h2>Data Notice &amp; Limitations</h2>
  <p>${escapeHtml(response.data_notice)}</p>
  <p>Automated valuation models rely on historical structured data and synthetic demonstration benchmarks. They do not replace an in-person inspection or licensed residential real estate appraisal.</p>
  <div class="footer">EstateValue Residential Valuation Technology</div>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `EstateValue-Report-${submittedProperty.state}-${submittedProperty.sale_year}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function ValuationReportPage({
  outcome,
  onNavigate,
}: ValuationReportPageProps) {
  if (!outcome) {
    return (
      <div className="bg-[#FAF9F6] min-h-[70vh] py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#1D4ED8]">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h1 className="font-display text-2xl font-bold text-[#0B1B36]">
                No Valuation Report Generated Yet
              </h1>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Submit your property details on the Property Valuation page to generate an
                estimated property value and detailed valuation report.
              </p>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('valuation')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1B36] px-5 py-3 text-sm font-semibold text-white hover:bg-[#173766] transition-colors whitespace-nowrap"
              >
                <span>Go to Property Valuation</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { response, submittedProperty, requestedAtIso, source } = outcome;
  const isPreview = source === 'ui_preview';
  const monthLabel =
    MONTH_NAMES[submittedProperty.sale_month - 1] ??
    String(submittedProperty.sale_month);
  const pricePerSqft =
    submittedProperty.living_area_sqft > 0
      ? response.predicted_price_usd / submittedProperty.living_area_sqft
      : 0;
  const comparableSales = Array.isArray(response.comparable_sales)
    ? response.comparable_sales
    : [];

  const propertySummaryItems = [
    { label: 'Property Type', value: submittedProperty.property_type },
    { label: 'Location', value: `${submittedProperty.county} County, ${submittedProperty.state}` },
    {
      label: 'Living Area',
      value: `${submittedProperty.living_area_sqft.toLocaleString('en-US')} sqft`,
      mono: true,
    },
    {
      label: 'Lot Size',
      value: `${submittedProperty.lot_size_sqft.toLocaleString('en-US')} sqft`,
      mono: true,
    },
    {
      label: 'Bedrooms / Bathrooms',
      value: `${submittedProperty.bedrooms} Bedrooms · ${submittedProperty.bathrooms} Bathrooms`,
    },
    { label: 'Garage Spaces', value: `${submittedProperty.garage_spaces} spaces` },
    { label: 'Year Built', value: String(submittedProperty.year_built), mono: true },
    { label: 'Property Condition', value: submittedProperty.condition },
    {
      label: 'Coordinates',
      value: `${submittedProperty.latitude.toFixed(4)}, ${submittedProperty.longitude.toFixed(4)}`,
      mono: true,
    },
    {
      label: 'Target Valuation Date',
      value: `${monthLabel} ${submittedProperty.sale_year}`,
    },
  ];

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-10 lg:py-12">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6"
      >
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 print:hidden">
          <button
            type="button"
            onClick={() => onNavigate('valuation')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B36] hover:text-[#1D4ED8] transition-colors self-start"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Property Valuation</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print Report</span>
            </button>
            <button
              type="button"
              onClick={() => downloadHtmlReport(outcome)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B1B36] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173766] transition-colors whitespace-nowrap"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Report</span>
            </button>
          </div>
        </div>

        {/* Source Status Banner */}
        {isPreview ? (
          <div
            role="note"
            className="rounded-2xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3"
          >
            <FlaskConical
              className="h-5 w-5 text-amber-800 mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-amber-950">
                Demonstration Preview Only — Not a Live Model Prediction
              </p>
              <p className="text-amber-900 leading-relaxed">
                This report was generated in Demonstration Preview Mode for layout testing
                because the FastAPI backend was not queried. Configure{' '}
                <code className="font-mono-tabular font-medium">VITE_API_BASE_URL</code>{' '}
                to receive live predictions.
              </p>
            </div>
          </div>
        ) : (
          <div
            role="status"
            className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-4 flex items-start gap-3"
          >
            <CheckCircle2
              className="h-5 w-5 text-emerald-700 mt-0.5 shrink-0"
              aria-hidden="true"
            />
            <p className="text-sm text-emerald-950">
              <span className="font-semibold">Live Valuation Completed:</span> Returned
              successfully by the configured FastAPI prediction endpoint.
            </p>
          </div>
        )}

        {/* Primary Valuation Report Card */}
        <article className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
          <div className="bg-[#0B1B36] text-white p-8 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs font-medium text-blue-200">
                  {isPreview
                    ? 'EstateValue Demonstration Preview Report'
                    : 'EstateValue Property Valuation Report'}
                </p>
                <p className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-mono-tabular">
                  {usdFormatter.format(response.predicted_price_usd)}
                </p>
                <p className="text-sm text-slate-300">
                  {submittedProperty.property_type} in {submittedProperty.county} County,{' '}
                  {submittedProperty.state} · Estimated Value ({response.currency})
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t md:border-t-0 md:border-l border-white/15 pt-5 md:pt-0 md:pl-8">
                <div>
                  <p className="text-xs text-blue-200">Model Used</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {response.model}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-blue-200">Valuation Date</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {monthLabel} {submittedProperty.sale_year}
                  </p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Generated {new Date(requestedAtIso).toLocaleDateString('en-US')}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Property Summary */}
          <div className="p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <h1 className="font-display text-xl font-bold text-[#0B1B36]">
                  Property Summary
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Submitted residential specifications used to compute this estimate
                </p>
              </div>
              <p className="font-mono-tabular text-sm font-medium text-slate-700">
                Implied Rate: {usdPreciseFormatter.format(pricePerSqft)} / sqft
              </p>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {propertySummaryItems.map((item) => (
                <div key={item.label} className="space-y-1">
                  <dt className="text-xs font-medium text-slate-500">{item.label}</dt>
                  <dd
                    className={`text-sm font-semibold text-[#0B1B36] ${
                      item.mono ? 'font-mono-tabular' : ''
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Comparable Sales Section — ONLY rendered when actual comparable_sales data is returned */}
          {comparableSales.length > 0 && (
            <div className="px-8 pb-8 pt-2 border-t border-slate-200 space-y-4">
              <div className="pt-6">
                <h2 className="font-display text-lg font-semibold text-[#0B1B36]">
                  Comparable Sales
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Comparable transactions returned by the valuation service.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-left text-xs font-medium text-slate-500">
                      <th className="py-2 pr-4">Location / Address</th>
                      <th className="py-2 px-3">Type</th>
                      <th className="py-2 px-3 text-right">Living Area</th>
                      <th className="py-2 pl-3 text-right">Sale Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {comparableSales.map((comp, idx) => (
                      <tr key={`${comp.county}-${idx}`}>
                        <td className="py-3 pr-4 font-medium text-slate-900">
                          {comp.address
                            ? `${comp.address} (${comp.county}, ${comp.state})`
                            : `${comp.county} County, ${comp.state}`}
                        </td>
                        <td className="py-3 px-3 text-slate-600">{comp.property_type}</td>
                        <td className="py-3 px-3 text-right font-mono-tabular text-slate-700">
                          {comp.living_area_sqft.toLocaleString('en-US')} sqft
                        </td>
                        <td className="py-3 pl-3 text-right font-mono-tabular font-semibold text-[#0B1B36]">
                          {usdFormatter.format(comp.sale_price_usd)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Model Limitations & Synthetic-Data Warning */}
          <div className="p-8 bg-[#FAF9F6] border-t border-slate-200 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-base font-semibold text-[#0B1B36] flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />
                <span>Model Limitations &amp; Valuation Scope</span>
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Statistical and machine learning valuation models estimate market value
                from structured property attributes and historical records. They cannot
                inspect interior renovations, roof or foundation condition, school
                district boundary shifts, view premiums, or neighborhood micro-trends.
                This report is an automated informational estimate and is not a certified
                real estate appraisal.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1">
              <p className="text-xs font-semibold text-slate-700">
                Service Data Notice
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {response.data_notice}
              </p>
            </div>

            <SyntheticNotice
              tone="warning"
              title="Synthetic Data & Appraisal Warning"
              message="EstateValue's demonstration corpus (1,500 properties / 2,614 transaction records) and baseline benchmarks are synthetic. Do not rely on demonstration or preview figures for mortgage underwriting, tax appeals, or binding real estate transactions."
            />
          </div>
        </article>
      </motion.div>
    </div>
  );
}
