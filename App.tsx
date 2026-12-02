/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import {
  EMPTY_VALUATION_FORM,
  SYNTHETIC_STATE_DISTRIBUTION,
} from './data/syntheticDataset';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactPage } from './pages/ContactPage';
import { ExploreMarketsPage } from './pages/ExploreMarketsPage';
import { HomePage } from './pages/HomePage';
import { PropertyValuationPage } from './pages/PropertyValuationPage';
import { ValuationReportPage } from './pages/ValuationReportPage';
import type {
  NavSection,
  PredictionOutcome,
  PropertyType,
  ValuationFormValues,
} from './types/valuation';

const VALID_SECTIONS: NavSection[] = [
  'home',
  'valuation',
  'report',
  'markets',
  'about',
  'contact',
];

function getInitialSection(): NavSection {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '') as NavSection;
  return VALID_SECTIONS.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>(getInitialSection);
  const [formValues, setFormValues] = useState<ValuationFormValues>(
    EMPTY_VALUATION_FORM,
  );
  const [previewMode, setPreviewMode] = useState<boolean>(false);
  const [latestPrediction, setLatestPrediction] =
    useState<PredictionOutcome | null>(null);
  const [selectedMarketState, setSelectedMarketState] = useState<string>('TX');

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as NavSection;
      if (VALID_SECTIONS.includes(hash)) {
        setActiveSection(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    if (window.location.hash !== `#${section}`) {
      window.history.pushState(null, '', `#${section}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartEstimateFromSearch = ({
    state,
    county,
    propertyType,
  }: {
    state: string;
    county: string;
    propertyType: PropertyType;
  }) => {
    const matchedState = SYNTHETIC_STATE_DISTRIBUTION.find(
      (s) => s.state === state,
    );
    const matchedCounty = matchedState?.counties.find(
      (c) => c.county.toLowerCase() === county.toLowerCase(),
    );

    setFormValues((prev) => ({
      ...prev,
      state,
      county: county || matchedState?.primaryCounty || prev.county,
      property_type: propertyType,
      latitude:
        matchedCounty !== undefined
          ? String(matchedCounty.latitude)
          : matchedState !== undefined
            ? String(matchedState.latitude)
            : prev.latitude,
      longitude:
        matchedCounty !== undefined
          ? String(matchedCounty.longitude)
          : matchedState !== undefined
            ? String(matchedState.longitude)
            : prev.longitude,
    }));
    handleNavigate('valuation');
  };

  const handleStartCountyEstimate = ({
    state,
    county,
    propertyType,
    latitude,
    longitude,
  }: {
    state: string;
    county: string;
    propertyType: PropertyType;
    latitude: number;
    longitude: number;
  }) => {
    setFormValues((prev) => ({
      ...prev,
      state,
      county,
      property_type: propertyType,
      latitude: String(latitude),
      longitude: String(longitude),
    }));
    handleNavigate('valuation');
  };

  const handleExploreStateMarket = (stateCode: string) => {
    setSelectedMarketState(stateCode);
    handleNavigate('markets');
  };

  const handlePredictionSuccess = (outcome: PredictionOutcome) => {
    setLatestPrediction(outcome);
    handleNavigate('report');
  };

  return (
    <Layout
      activeSection={activeSection}
      onNavigate={handleNavigate}
      hasValuationReport={latestPrediction !== null}
    >
      {activeSection === 'home' && (
        <HomePage
          onNavigate={handleNavigate}
          onStartEstimateFromSearch={handleStartEstimateFromSearch}
          onExploreStateMarket={handleExploreStateMarket}
        />
      )}
      {activeSection === 'valuation' && (
        <PropertyValuationPage
          formValues={formValues}
          onChangeFormValues={setFormValues}
          previewMode={previewMode}
          onTogglePreviewMode={setPreviewMode}
          onPredictionSuccess={handlePredictionSuccess}
        />
      )}
      {activeSection === 'report' && (
        <ValuationReportPage
          outcome={latestPrediction}
          onNavigate={handleNavigate}
        />
      )}
      {activeSection === 'markets' && (
        <ExploreMarketsPage
          selectedStateCode={selectedMarketState}
          onSelectStateCode={setSelectedMarketState}
          onStartCountyEstimate={handleStartCountyEstimate}
        />
      )}
      {activeSection === 'about' && <AboutUsPage onNavigate={handleNavigate} />}
      {activeSection === 'contact' && <ContactPage onNavigate={handleNavigate} />}
    </Layout>
  );
}
