/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PosAppSection } from './components/PosAppSection';
import { Footer } from './components/Footer';
import { PosSimulatorModal } from './components/PosSimulatorModal';
import { ContactQuoteModal } from './components/ContactQuoteModal';
import { InquiriesPortalModal } from './components/InquiriesPortalModal';
import { AuthProvider } from './context/AuthContext';
import { Phone, ArrowUpRight } from 'lucide-react';
import { COMPANY_INFO } from './data/solutionsData';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [isPosSimulatorOpen, setIsPosSimulatorOpen] = useState(false);
  const [consultationNeed, setConsultationNeed] = useState<'it_only' | 'pos_only' | 'both_bundle' | 'emergency'>('both_bundle');
  const [consultationNotes, setConsultationNotes] = useState('');

  const handleOpenConsultation = (need: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency' = 'both_bundle', notes = '') => {
    setConsultationNeed(need);
    setConsultationNotes(notes);
    setIsConsultationOpen(true);
  };

  const handleScrollToPosApp = () => {
    const el = document.getElementById('pos-app');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsPosSimulatorOpen(true);
    }
  };

  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#f0f6fc] text-slate-800 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
        {/* Navigation */}
        <Navbar
          onOpenConsultation={(need) => handleOpenConsultation(need || 'both_bundle')}
          onOpenPortal={() => setIsPortalOpen(true)}
        />

        {/* Main Content Sections */}
        <main className="flex-1">
          <Hero
            onOpenConsultation={(need) => handleOpenConsultation(need || 'both_bundle')}
            onOpenPosSimulator={handleScrollToPosApp}
          />
          <PosAppSection
            onOpenConsultation={(need, notes) => handleOpenConsultation(need || 'pos_only', notes || '')}
            onOpenFullscreen={() => setIsPosSimulatorOpen(true)}
          />
        </main>

        {/* Footer */}
        <Footer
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
