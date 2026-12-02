import { useState, type ReactNode } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import type { NavSection } from '../types/valuation';

interface LayoutProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  hasValuationReport: boolean;
  children: ReactNode;
}

const NAV_LINKS: Array<{ id: NavSection; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'valuation', label: 'Property Valuation' },
  { id: 'markets', label: 'Explore Markets' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
];

export function Layout({
  activeSection,
  onNavigate,
  hasValuationReport,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('home');
            }}
            className="font-display text-xl font-bold tracking-tight text-[#0B1B36] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
          >
            EstateValue
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === 'valuation' && activeSection === 'report');
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(link.id);
                  }}
                  className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 hover:text-[#0B1B36] ${
                    isActive
                      ? 'text-[#0B1B36] font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-[#1D4ED8]'
                      : 'hover:underline hover:underline-offset-8 hover:decoration-slate-300'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Prominent Primary CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('valuation')}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#0B1B36] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#173766] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <span>Get Property Estimate</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-80 max-w-[85vw] bg-white shadow-xl flex flex-col border-l border-slate-200">
            <div className="flex h-18 items-center justify-between px-6 border-b border-slate-200">
              <span className="font-display text-lg font-bold text-[#0B1B36]">
                EstateValue
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavigate(link.id)}
                    className={`w-full min-h-11 flex items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0B1B36] text-white'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B1B36]'
                    }`}
                  >
                    <span>{link.label}</span>
                  </button>
                );
              })}

              {hasValuationReport && (
                <button
                  type="button"
                  onClick={() => handleNavigate('report')}
                  className={`w-full min-h-11 flex items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeSection === 'report'
                      ? 'bg-[#0B1B36] text-white'
                      : 'text-blue-700 hover:bg-blue-50'
                  }`}
                >
                  <span>Latest Valuation Report</span>
                </button>
              )}
            </nav>

            <div className="p-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => handleNavigate('valuation')}
                className="w-full min-h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B1B36] px-4 py-3 text-sm font-semibold text-white hover:bg-[#173766] transition-colors"
              >
                <span>Get Property Estimate</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Commercial Footer */}
      <footer className="bg-[#0B1B36] text-slate-300 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-4">
              <span className="font-display text-xl font-bold tracking-tight text-white">
                EstateValue
              </span>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                Data-driven US residential property valuation and regional market intelligence,
                built to bring transparent pricing methodology to homeowners, buyers, and real
                estate professionals.
              </p>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Demonstration Notice: Market explorer summaries and baseline model metrics
                use a synthetic demonstration dataset (1,500 properties / 2,614 transaction
                records) and do not constitute a certified real estate appraisal.
              </p>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h2 className="font-display text-sm font-semibold text-white">
                Platform
              </h2>
              <ul className="space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate(link.id);
                      }}
                      className="text-slate-300 hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                {hasValuationReport && (
                  <li>
                    <a
                      href="#report"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavigate('report');
                      }}
                      className="text-blue-300 hover:text-white transition-colors"
                    >
                      Latest Valuation Report
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h2 className="font-display text-sm font-semibold text-white">
                Ready for an Estimate?
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Enter your property&apos;s square footage, location, and condition to generate
                a structured valuation report.
              </p>
              <div className="pt-1 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleNavigate('valuation')}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 transition-colors whitespace-nowrap"
                >
                  <span>Get Property Estimate</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => handleNavigate('contact')}
                  className="inline-flex items-center rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  Contact Team
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-400">
            <p>&copy; {new Date().getFullYear()} EstateValue. All rights reserved.</p>
            <p>US Residential Property Valuation Technology · Configurable FastAPI Backend</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
