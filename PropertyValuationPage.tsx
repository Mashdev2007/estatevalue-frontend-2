import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Compass,
  FlaskConical,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PropertyImage } from '../components/PropertyImage';
import { SyntheticNotice } from '../components/SyntheticNotice';
import {
  BRAND_ASSETS,
  EMPTY_VALUATION_FORM,
  MONTH_OPTIONS,
  PROPERTY_CONDITION_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  SAMPLE_PROPERTY_PRESETS,
  SYNTHETIC_STATE_DISTRIBUTION,
  US_STATES,
} from '../data/syntheticDataset';
import {
  getConfiguredApiBaseUrl,
  requestPropertyValuation,
  runUiPreviewSimulation,
  ValuationApiError,
} from '../services/valuationApi';
import type {
  PredictionOutcome,
  PredictionRequestPayload,
  PropertyCondition,
  PropertyType,
  ValuationFormValues,
} from '../types/valuation';

interface PropertyValuationPageProps {
  formValues: ValuationFormValues;
  onChangeFormValues: (values: ValuationFormValues) => void;
  previewMode: boolean;
  onTogglePreviewMode: (enabled: boolean) => void;
  onPredictionSuccess: (outcome: PredictionOutcome) => void;
}

type FieldErrors = Partial<Record<keyof ValuationFormValues, string>>;

function validateForm(values: ValuationFormValues): {
  errors: FieldErrors;
  payload: PredictionRequestPayload | null;
} {
  const errors: FieldErrors = {};

  const livingArea = Number(values.living_area_sqft);
  if (
    !values.living_area_sqft.trim() ||
    !Number.isFinite(livingArea) ||
    livingArea < 200 ||
    livingArea > 30000
  ) {
    errors.living_area_sqft = 'Enter a living area between 200 and 30,000 sqft.';
  }

  const lotSize = Number(values.lot_size_sqft);
  if (
    !values.lot_size_sqft.trim() ||
    !Number.isFinite(lotSize) ||
    lotSize < 0 ||
    lotSize > 5000000
  ) {
    errors.lot_size_sqft =
      'Enter a valid lot size (0 or greater, up to 5,000,000 sqft).';
  }

  const bedrooms = Number(values.bedrooms);
  if (
    !values.bedrooms.trim() ||
    !Number.isFinite(bedrooms) ||
    bedrooms < 0 ||
    bedrooms > 20 ||
    !Number.isInteger(bedrooms)
  ) {
    errors.bedrooms = 'Enter a whole number of bedrooms between 0 and 20.';
  }

  const bathrooms = Number(values.bathrooms);
  if (
    !values.bathrooms.trim() ||
    !Number.isFinite(bathrooms) ||
    bathrooms < 0.5 ||
    bathrooms > 20
  ) {
    errors.bathrooms = 'Enter bathrooms between 0.5 and 20 (e.g. 2.5).';
  }

  const yearBuilt = Number(values.year_built);
  if (
    !values.year_built.trim() ||
    !Number.isInteger(yearBuilt) ||
    yearBuilt < 1800 ||
    yearBuilt > 2027
  ) {
    errors.year_built = 'Enter a construction year between 1800 and 2027.';
  }

  const garageSpaces = Number(values.garage_spaces);
  if (
    !values.garage_spaces.trim() ||
    !Number.isFinite(garageSpaces) ||
    garageSpaces < 0 ||
    garageSpaces > 15
  ) {
    errors.garage_spaces = 'Enter garage spaces between 0 and 15.';
  }

  const latitude = Number(values.latitude);
  if (
    !values.latitude.trim() ||
    !Number.isFinite(latitude) ||
    latitude < 18 ||
    latitude > 72
  ) {
    errors.latitude = 'Enter a valid US latitude between 18.0 and 72.0.';
  }

  const longitude = Number(values.longitude);
  if (
    !values.longitude.trim() ||
    !Number.isFinite(longitude) ||
    longitude < -180 ||
    longitude > -65
  ) {
    errors.longitude = 'Enter a valid US longitude between -180.0 and -65.0.';
  }

  const saleYear = Number(values.sale_year);
  if (
    !values.sale_year.trim() ||
    !Number.isInteger(saleYear) ||
    saleYear < 1990 ||
    saleYear > 2035
  ) {
    errors.sale_year = 'Enter a valuation year between 1990 and 2035.';
  }

  const saleMonth = Number(values.sale_month);
  if (
    !values.sale_month.trim() ||
    !Number.isInteger(saleMonth) ||
    saleMonth < 1 ||
    saleMonth > 12
  ) {
    errors.sale_month = 'Select a valuation month from 1 to 12.';
  }

  if (!PROPERTY_TYPE_OPTIONS.includes(values.property_type)) {
    errors.property_type = 'Select a valid property type.';
  }

  if (!values.state.trim()) {
    errors.state = 'Select a US state.';
  }

  if (values.county.trim().length < 2) {
    errors.county = 'Enter the county name (at least 2 characters).';
  }

  if (!PROPERTY_CONDITION_OPTIONS.includes(values.condition)) {
    errors.condition = 'Select a property condition.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, payload: null };
  }

  return {
    errors: {},
    payload: {
      living_area_sqft: livingArea,
      lot_size_sqft: lotSize,
      bedrooms,
      bathrooms,
      year_built: yearBuilt,
      garage_spaces: garageSpaces,
      latitude,
      longitude,
      sale_year: saleYear,
      sale_month: saleMonth,
      property_type: values.property_type,
      state: values.state.trim().toUpperCase(),
      county: values.county.trim(),
      condition: values.condition,
    },
  };
}

export function PropertyValuationPage({
  formValues,
  onChangeFormValues,
  previewMode,
  onTogglePreviewMode,
  onPredictionSuccess,
}: PropertyValuationPageProps) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [lastValidPayload, setLastValidPayload] =
    useState<PredictionRequestPayload | null>(null);

  const configuredApiUrl = getConfiguredApiBaseUrl();

  const updateField = <K extends keyof ValuationFormValues>(
    field: K,
    value: ValuationFormValues[K],
  ) => {
    onChangeFormValues({ ...formValues, [field]: value });
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (apiError) {
      setApiError(null);
    }
  };

  const handleApplyPreset = (presetValues: ValuationFormValues) => {
    onChangeFormValues({ ...presetValues });
    setErrors({});
    setApiError(null);
  };

  const handleFillStateCoordinates = () => {
    const matchedState = SYNTHETIC_STATE_DISTRIBUTION.find(
      (s) => s.state === formValues.state,
    );
    if (!matchedState) return;
    const matchedCounty = matchedState.counties.find(
      (c) => c.county.toLowerCase() === formValues.county.trim().toLowerCase(),
    );
    onChangeFormValues({
      ...formValues,
      county: formValues.county.trim() || matchedState.primaryCounty,
      latitude: String(matchedCounty?.latitude ?? matchedState.latitude),
      longitude: String(matchedCounty?.longitude ?? matchedState.longitude),
    });
    setErrors((prev) => {
      const next = { ...prev };
      delete next.latitude;
      delete next.longitude;
      delete next.county;
      return next;
    });
  };

  const handleReset = () => {
    onChangeFormValues({ ...EMPTY_VALUATION_FORM });
    setErrors({});
    setApiError(null);
    setLastValidPayload(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setApiError(null);

    const { errors: validationErrors, payload } = validateForm(formValues);
    if (!payload) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setLastValidPayload(payload);
    setIsSubmitting(true);

    try {
      if (previewMode) {
        await new Promise((resolve) => setTimeout(resolve, 250));
        const simulatedResponse = runUiPreviewSimulation(payload);
        onPredictionSuccess({
          response: simulatedResponse,
          submittedProperty: payload,
          requestedAtIso: new Date().toISOString(),
          source: 'ui_preview',
        });
      } else {
        const response = await requestPropertyValuation(payload);
        onPredictionSuccess({
          response,
          submittedProperty: payload,
          requestedAtIso: new Date().toISOString(),
          source: 'live_api',
        });
      }
    } catch (err) {
      if (err instanceof ValuationApiError) {
        setApiError(err.message);
      } else if (err instanceof Error) {
        setApiError(err.message);
      } else {
        setApiError(
          'An unexpected error occurred while contacting the valuation service.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRunPreviewFallback = () => {
    const payload = lastValidPayload ?? validateForm(formValues).payload;
    if (!payload) return;
    onTogglePreviewMode(true);
    setApiError(null);
    const simulatedResponse = runUiPreviewSimulation(payload);
    onPredictionSuccess({
      response: simulatedResponse,
      submittedProperty: payload,
      requestedAtIso: new Date().toISOString(),
      source: 'ui_preview',
    });
  };

  const inputClass = (field: keyof ValuationFormValues) =>
    `w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 bg-white transition-colors focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
    }`;

  const stateHasQuickCoords = SYNTHETIC_STATE_DISTRIBUTION.some(
    (s) => s.state === formValues.state,
  );

  return (
    <div className="bg-[#FAF9F6] min-h-screen">
      {/* Page Intro Header */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-sm font-semibold text-[#1D4ED8]">
                Residential Valuation Worksheet
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1B36] text-balance">
                Get Your Property Valuation Estimate
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                Complete the three guided sections below to generate a structured property
                valuation report. Every field maps directly to our FastAPI{' '}
                <code className="font-mono-tabular text-sm text-[#0B1B36]">/predict</code>{' '}
                valuation endpoint.
              </p>
            </div>

            <div className="lg:col-span-5 hidden lg:block">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
                <PropertyImage
                  src={BRAND_ASSETS.suburbanCraftsman}
                  alt="Modern American single-family residence exterior"
                  className="w-full h-full object-cover"
                  fallbackTitle="EstateValue Property Valuation"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Guided Form Area */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        {/* Sample Presets & Mode Toolbar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="space-y-0.5">
              <h2 className="font-display text-sm font-semibold text-[#0B1B36]">
                Quick-Fill Example Homes
              </h2>
              <p className="text-xs text-slate-500">
                Populate realistic sample attributes to try the valuation workflow quickly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {SAMPLE_PROPERTY_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset.values)}
                  className="rounded-lg border border-blue-200 bg-blue-50/70 px-3 py-2 text-xs font-medium text-[#0B1B36] hover:bg-blue-100 transition-colors whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear Form</span>
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-600">
              {configuredApiUrl ? (
                <CheckCircle2
                  className="h-4 w-4 text-emerald-600 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <AlertCircle
                  className="h-4 w-4 text-amber-600 shrink-0"
                  aria-hidden="true"
                />
              )}
              <span>
                {configuredApiUrl
                  ? 'Live backend endpoint configured via VITE_API_BASE_URL.'
                  : 'VITE_API_BASE_URL is not configured. Use Demonstration Preview Mode to test the UI workflow.'}
              </span>
            </div>

            <div
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100 p-1 self-start sm:self-auto shrink-0"
              role="group"
              aria-label="Prediction Request Mode"
            >
              <button
                type="button"
                onClick={() => {
                  onTogglePreviewMode(false);
                  setApiError(null);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  !previewMode
                    ? 'bg-white text-[#0B1B36] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Live API
              </button>
              <button
                type="button"
                onClick={() => {
                  onTogglePreviewMode(true);
                  setApiError(null);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  previewMode
                    ? 'bg-amber-100 text-amber-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Demonstration Preview Mode
              </button>
            </div>
          </div>
        </div>

        {previewMode && (
          <SyntheticNotice
            tone="warning"
            title="Demonstration Preview Mode Active"
            message="When Demonstration Preview Mode is enabled, EstateValue generates a simulated client-side estimate solely to preview the report layout when the backend is unavailable. Preview estimates are not produced by the live FastAPI model."
          />
        )}

        {apiError && (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-5 space-y-3"
          >
            <div className="flex items-start gap-3">
              <AlertCircle
                className="h-5 w-5 text-red-700 mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-1">
                <h2 className="text-sm font-semibold text-red-950">
                  Unable to Retrieve Valuation Estimate
                </h2>
                <p className="text-sm text-red-900 leading-relaxed">{apiError}</p>
              </div>
            </div>
            {lastValidPayload && (
              <div className="pl-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRunPreviewFallback}
                  className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-200 transition-colors whitespace-nowrap"
                >
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Preview Report Layout (Demonstration Only)</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* Multi-Section Guided Valuation Form */}
        <motion.form
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          noValidate
          className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-200"
        >
          {/* Section 1: Location & Property Type */}
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                  Step 01 of 03
                </p>
                <h2 className="font-display text-xl font-semibold text-[#0B1B36] mt-0.5">
                  Location &amp; Property Classification
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Identify where the property is located and its residential category.
                </p>
              </div>

              {stateHasQuickCoords && (
                <button
                  type="button"
                  onClick={handleFillStateCoordinates}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-[#0B1B36] hover:bg-slate-100 transition-colors whitespace-nowrap self-start sm:self-auto"
                >
                  <Compass className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                  <span>Use {formValues.state} Center Coordinates</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label
                  htmlFor="property_type"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Property Type
                </label>
                <select
                  id="property_type"
                  value={formValues.property_type}
                  onChange={(e) =>
                    updateField('property_type', e.target.value as PropertyType)
                  }
                  className={inputClass('property_type')}
                >
                  {PROPERTY_TYPE_OPTIONS.map((typeOption) => (
                    <option key={typeOption} value={typeOption}>
                      {typeOption}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">
                  Primary residential structure category.
                </p>
                {errors.property_type && (
                  <p className="mt-1 text-xs text-red-600">{errors.property_type}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="state"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  State
                </label>
                <select
                  id="state"
                  value={formValues.state}
                  onChange={(e) => updateField('state', e.target.value)}
                  className={inputClass('state')}
                >
                  {US_STATES.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.code} — {st.name}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">
                  US state or District of Columbia.
                </p>
                {errors.state && (
                  <p className="mt-1 text-xs text-red-600">{errors.state}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="county"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  County
                </label>
                <input
                  id="county"
                  type="text"
                  placeholder="e.g. Travis"
                  value={formValues.county}
                  onChange={(e) => updateField('county', e.target.value)}
                  className={inputClass('county')}
                  aria-invalid={Boolean(errors.county)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  County name without the word &ldquo;County&rdquo; (e.g. King, Travis).
                </p>
                {errors.county && (
                  <p className="mt-1 text-xs text-red-600">{errors.county}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="latitude"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Latitude
                </label>
                <input
                  id="latitude"
                  type="number"
                  step="0.0001"
                  placeholder="e.g. 30.2672"
                  value={formValues.latitude}
                  onChange={(e) => updateField('latitude', e.target.value)}
                  className={`${inputClass('latitude')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.latitude)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Decimal north latitude (between 18.0 and 72.0 for US locations).
                </p>
                {errors.latitude && (
                  <p className="mt-1 text-xs text-red-600">{errors.latitude}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="longitude"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Longitude
                </label>
                <input
                  id="longitude"
                  type="number"
                  step="0.0001"
                  placeholder="e.g. -97.7431"
                  value={formValues.longitude}
                  onChange={(e) => updateField('longitude', e.target.value)}
                  className={`${inputClass('longitude')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.longitude)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Decimal west longitude (negative value, e.g. -97.7431).
                </p>
                {errors.longitude && (
                  <p className="mt-1 text-xs text-red-600">{errors.longitude}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 2: Home Size & Layout */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                Step 02 of 03
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B1B36] mt-0.5">
                Home Size &amp; Interior Layout
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Interior finished square footage, parcel size, rooms, and parking capacity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div>
                <label
                  htmlFor="living_area_sqft"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Living Area (sqft)
                </label>
                <input
                  id="living_area_sqft"
                  type="number"
                  min={200}
                  max={30000}
                  step="1"
                  placeholder="e.g. 2450"
                  value={formValues.living_area_sqft}
                  onChange={(e) => updateField('living_area_sqft', e.target.value)}
                  className={`${inputClass('living_area_sqft')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.living_area_sqft)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Finished above-grade interior living space in square feet.
                </p>
                {errors.living_area_sqft && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.living_area_sqft}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="lot_size_sqft"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Lot Size (sqft)
                </label>
                <input
                  id="lot_size_sqft"
                  type="number"
                  min={0}
                  max={5000000}
                  step="1"
                  placeholder="e.g. 7800"
                  value={formValues.lot_size_sqft}
                  onChange={(e) => updateField('lot_size_sqft', e.target.value)}
                  className={`${inputClass('lot_size_sqft')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.lot_size_sqft)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Total parcel land area in sqft (enter 0 for condominium units).
                </p>
                {errors.lot_size_sqft && (
                  <p className="mt-1 text-xs text-red-600">{errors.lot_size_sqft}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bedrooms"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Bedrooms
                </label>
                <input
                  id="bedrooms"
                  type="number"
                  min={0}
                  max={20}
                  step="1"
                  placeholder="e.g. 4"
                  value={formValues.bedrooms}
                  onChange={(e) => updateField('bedrooms', e.target.value)}
                  className={`${inputClass('bedrooms')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.bedrooms)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Total count of legal bedrooms.
                </p>
                {errors.bedrooms && (
                  <p className="mt-1 text-xs text-red-600">{errors.bedrooms}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="bathrooms"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Bathrooms
                </label>
                <input
                  id="bathrooms"
                  type="number"
                  min={0.5}
                  max={20}
                  step="0.5"
                  placeholder="e.g. 2.5"
                  value={formValues.bathrooms}
                  onChange={(e) => updateField('bathrooms', e.target.value)}
                  className={`${inputClass('bathrooms')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.bathrooms)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Full and half baths (e.g., 2.5 for two full and one half bath).
                </p>
                {errors.bathrooms && (
                  <p className="mt-1 text-xs text-red-600">{errors.bathrooms}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="garage_spaces"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Garage Spaces
                </label>
                <input
                  id="garage_spaces"
                  type="number"
                  min={0}
                  max={15}
                  step="1"
                  placeholder="e.g. 2"
                  value={formValues.garage_spaces}
                  onChange={(e) => updateField('garage_spaces', e.target.value)}
                  className={`${inputClass('garage_spaces')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.garage_spaces)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Number of enclosed garage parking bays.
                </p>
                {errors.garage_spaces && (
                  <p className="mt-1 text-xs text-red-600">{errors.garage_spaces}</p>
                )}
              </div>
            </div>
          </div>

          {/* Section 3: Age, Condition & Valuation Timing */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <p className="font-mono-tabular text-xs font-semibold text-[#1D4ED8]">
                Step 03 of 03
              </p>
              <h2 className="font-display text-xl font-semibold text-[#0B1B36] mt-0.5">
                Age, Condition &amp; Valuation Date
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Construction vintage, overall maintenance condition, and target valuation period.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label
                  htmlFor="year_built"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Year Built
                </label>
                <input
                  id="year_built"
                  type="number"
                  min={1800}
                  max={2027}
                  step="1"
                  placeholder="e.g. 2016"
                  value={formValues.year_built}
                  onChange={(e) => updateField('year_built', e.target.value)}
                  className={`${inputClass('year_built')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.year_built)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Original year of construction.
                </p>
                {errors.year_built && (
                  <p className="mt-1 text-xs text-red-600">{errors.year_built}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="condition"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Property Condition
                </label>
                <select
                  id="condition"
                  value={formValues.condition}
                  onChange={(e) =>
                    updateField('condition', e.target.value as PropertyCondition)
                  }
                  className={inputClass('condition')}
                >
                  {PROPERTY_CONDITION_OPTIONS.map((cond) => (
                    <option key={cond} value={cond}>
                      {cond}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">
                  Overall interior and exterior upkeep.
                </p>
                {errors.condition && (
                  <p className="mt-1 text-xs text-red-600">{errors.condition}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="sale_year"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Valuation Year
                </label>
                <input
                  id="sale_year"
                  type="number"
                  min={1990}
                  max={2035}
                  step="1"
                  placeholder="e.g. 2026"
                  value={formValues.sale_year}
                  onChange={(e) => updateField('sale_year', e.target.value)}
                  className={`${inputClass('sale_year')} font-mono-tabular`}
                  aria-invalid={Boolean(errors.sale_year)}
                />
                <p className="mt-1.5 text-xs text-slate-500">
                  Target year for valuation estimate.
                </p>
                {errors.sale_year && (
                  <p className="mt-1 text-xs text-red-600">{errors.sale_year}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="sale_month"
                  className="block text-sm font-medium text-slate-800 mb-1.5"
                >
                  Valuation Month
                </label>
                <select
                  id="sale_month"
                  value={formValues.sale_month}
                  onChange={(e) => updateField('sale_month', e.target.value)}
                  className={inputClass('sale_month')}
                >
                  {MONTH_OPTIONS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">
                  Calendar month (1–12).
                </p>
                {errors.sale_month && (
                  <p className="mt-1 text-xs text-red-600">{errors.sale_month}</p>
                )}
              </div>
            </div>
          </div>

          {/* Submit Footer */}
          <div className="p-6 sm:p-8 bg-slate-50/70 rounded-b-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-slate-600 max-w-md leading-relaxed">
              {previewMode
                ? 'Demonstration Preview Mode is active. Submitting generates a clearly labeled client-side preview report without calling the backend.'
                : 'Submitting transmits your property attributes to the configured FastAPI /predict endpoint.'}
            </p>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-white transition-colors whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed ${
                previewMode
                  ? 'bg-amber-700 hover:bg-amber-800'
                  : 'bg-[#0B1B36] hover:bg-[#173766]'
              }`}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Generating Valuation Report...</span>
                </>
              ) : (
                <>
                  <span>
                    {previewMode
                      ? 'Generate Preview Valuation Report'
                      : 'Get Property Estimate'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </section>
    </div>
  );
}
