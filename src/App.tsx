/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PosPage } from './components/PosPage';
import { StartupItPage } from './components/StartupItPage';
import { CctvPage } from './components/CctvPage';
import { InfrastructureMaintenancePage } from './components/InfrastructureMaintenancePage';
import { CrmPage } from './components/CrmPage';
import { OneStopHubPage } from './components/OneStopHubPage';
import { ProductsPage } from './components/ProductsPage';
import { ServicesPage } from './components/ServicesPage';
import { Footer } from './components/Footer';
import { PosSimulatorModal } from './components/PosSimulatorModal';
import { ContactQuoteModal } from './components/ContactQuoteModal';
import { InquiriesPortalModal } from './components/InquiriesPortalModal';
import { AuthProvider } from './context/AuthContext';
import { Phone, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from './data/solutionsData';
import { PageRoute } from './data/catalogData';

const parseHashToPage = (): PageRoute => {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'pos') return 'pos';
  if (hash === 'startup' || hash === 'startup-it') return 'startup';
  if (hash === 'cctv') return 'cctv';
  if (hash === 'infrastructure' || hash === 'infrastructure-maintenance') return 'infrastructure';
  if (hash === 'crm') return 'crm';
  if (hash === 'onestop' || hash === 'one-stop') return 'onestop';
  if (hash === 'products') return 'products';
  if (hash === 'services') return 'services';
  return 'home';
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(parseHashToPage);
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [isPosSimulatorOpen, setIsPosSimulatorOpen] = useState(false);
  const [consultationNeed, setConsultationNeed] = useState<'it_only' | 'pos_only' | 'both_bundle' | 'emergency'>('both_bundle');
  const [consultationNotes, setConsultationNotes] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashToPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (page === 'home') {
      window.location.hash = '';
    } else if (page === 'startup') {
      window.location.hash = '/startup-it';
    } else if (page === 'infrastructure') {
      window.location.hash = '/infrastructure-maintenance';
    } else if (page === 'onestop') {
      window.location.hash = '/one-stop';
    } else {
      window.location.hash = `/${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsultation = (need: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency' = 'both_bundle', notes = '') => {
    setConsultationNeed(need);
    setConsultationNotes(notes);
    setIsConsultationOpen(true);
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#f0f6fc] text-slate-800 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
        {/* Navigation */}
        <Navbar
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onOpenConsultation={(need) => handleOpenConsultation(need || 'both_bundle')}
          onOpenPortal={() => setIsPortalOpen(true)}
        />

        {/* Main Content Sections */}
        <main className="flex-1">
          {currentPage === 'pos' && (
            <PosPage
              onNavigate={handleNavigate}
              onOpenConsultation={(need, notes) =>
                handleOpenConsultation(need || 'pos_only', notes || '')
              }
              onOpenFullscreen={() => setIsPosSimulatorOpen(true)}
            />
          )}

          {currentPage === 'startup' && (
            <StartupItPage
              onNavigate={handleNavigate}
              onOpenConsultation={(need, notes) =>
                handleOpenConsultation(need || 'both_bundle', notes || '')
              }
            />
          )}

          {currentPage === 'cctv' && (
            <CctvPage
              onNavigate={handleNavigate}
              onOpenConsultation={(need, notes) =>
                handleOpenConsultation(need || 'it_only', notes || '')
              }
            />
          )}

          {currentPage === 'infrastructure' && (
            <InfrastructureMaintenancePage
              onNavigate={handleNavigate}
              onOpenConsultation={(need, notes) =>
                handleOpenConsultation(need || 'it_only', notes || '')
              }
            />
          )}

          {currentPage === 'crm' && (
            <CrmPage
              onNavigate={handleNavigate}
              onOpenConsultation={(need, notes) =>
                handleOpenConsultation(need || 'both_bundle', notes || '')
              }
            />
          )}

          {currentPage === 'onestop' && (
            <OneStopHubPage
              onNavigate={handleNavigate}
              onOpenConsultation={(need, notes) =>
                handleOpenConsultation(need || 'both_bundle', notes || '')
              }
            />
          )}

          {currentPage === 'products' && (
            <ProductsPage
              onNavigate={handleNavigate}
              onOpenConsultation={(need, notes) =>
                handleOpenConsultation(need || 'both_bundle', notes || '')
              }
              onOpenPosSimulator={() => handleNavigate('pos')}
            />
          )}

          {currentPage === 'services' && (
            <ServicesPage
              onNavigate={handleNavigate}
              onOpenConsultation={(need, notes) =>
                handleOpenConsultation(need || 'both_bundle', notes || '')
              }
            />
          )}

          {currentPage === 'home' && (
            <Hero
              onOpenConsultation={(need) => handleOpenConsultation(need || 'both_bundle')}
              onOpenPosSimulator={() => handleNavigate('pos')}
              onNavigate={handleNavigate}
            />
          )}
        </main>

        {/* Footer */}
        <Footer
          onNavigate={handleNavigate}
          onOpenConsultation={() => handleOpenConsultation('both_bundle')}
        />

        {/* Floating Quick Call Button */}
        <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
            className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 hover:bg-white text-slate-800 border border-blue-200/90 shadow-xl shadow-blue-900/10 backdrop-blur-md text-xs font-semibold transition-all hover:scale-105"
            title="Call Plan A Solution"
          >
            <Phone className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-slate-700 font-bold">{COMPANY_INFO.phone}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Interactive POS Terminal Simulator Modal */}
        <PosSimulatorModal
          isOpen={isPosSimulatorOpen}
          onClose={() => setIsPosSimulatorOpen(false)}
          onRequestQuote={() => handleOpenConsultation('pos_only', 'Inquired from Interactive POS Register Simulator')}
        />

        {/* Consultation & Quote Request Modal (Firestore synced) */}
        <ContactQuoteModal
          isOpen={isConsultationOpen}
          onClose={() => setIsConsultationOpen(false)}
          initialNeed={consultationNeed}
          initialNotes={consultationNotes}
        />

        {/* User Inquiries & Admin Dispatch Portal Modal */}
        <InquiriesPortalModal
          isOpen={isPortalOpen}
          onClose={() => setIsPortalOpen(false)}
          onOpenNewInquiry={() => {
            setIsPortalOpen(false);
            handleOpenConsultation('both_bundle');
          }}
        />
      </div>
    </AuthProvider>
  );
}
