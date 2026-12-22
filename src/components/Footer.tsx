import React from 'react';
import { COMPANY_INFO } from '../data/solutionsData';
import { PageRoute } from '../data/catalogData';
import { Phone, Mail, ArrowRight, Construction } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConsultation }) => {
  return (
    <footer className="bg-[#e7f1fb] border-t border-blue-200/80 text-slate-600 text-xs">
      {/* Pre-Footer Under Construction Contact Bar */}
      <div className="border-b border-blue-900/20 bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 py-10 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 text-xs font-bold mb-1">
              <Construction className="w-3.5 h-3.5" />
              <span>Under Construction</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Need IT Services or POS Hardware Right Away?
            </h3>
            <p className="text-blue-100 text-xs sm:text-sm max-w-xl">
              Our team is actively deploying hardware and managing IT networks for businesses. Contact us directly for immediate quotes and service.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={onOpenConsultation}
              className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/30 transition-all flex items-center gap-2"
            >
              <span>Submit Service Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-cyan-300" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl overflow-hidden shadow-md border border-blue-200/80 shrink-0 bg-indigo-900">
                <img
                  src="/assets/aistudio/image_2ad69560.png"
                  alt="Plan A Solution PAS logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.42]"
                />
              </div>
              <span className="text-base font-bold tracking-tight text-slate-900">
                PLAN A <span className="text-blue-600">SOLUTION</span>
              </span>
            </div>

            <p className="text-slate-600 text-xs leading-relaxed">
              Complete IT infrastructure, office automation, POS systems, CCTV, custom webpages, apps, and PC/IT support for small businesses and startups.
            </p>
          </div>

          {/* Navigation & Direct Contacts */}
          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold">
            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-slate-700">
              <button
                onClick={() => onNavigate('home')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                Home
              </button>
              <button
                onClick={() => onNavigate('pos')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                POS
              </button>
              <button
                onClick={() => onNavigate('startup')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                Startup IT
              </button>
              <button
                onClick={() => onNavigate('cctv')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                CCTV
              </button>
              <button
                onClick={() => onNavigate('infrastructure')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                Infrastructure
              </button>
              <button
                onClick={() => onNavigate('crm')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                CRM
              </button>
              <button
                onClick={() => onNavigate('onestop')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                One-Stop
              </button>
              <button
                onClick={() => onNavigate('products')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                Products
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
              >
                Services
              </button>
            </nav>

            <span aria-hidden="true" className="text-blue-300 hidden sm:inline">·</span>

            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-2 text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="flex items-center gap-2 text-slate-700 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-4 h-4 text-blue-600 shrink-0" />
              <span>{COMPANY_INFO.email}</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 mt-6 border-t border-blue-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName} (<a href={COMPANY_INFO.website} className="hover:text-blue-700 underline transition-colors">{COMPANY_INFO.domain}</a>). All rights reserved.
          </div>

          <div className="flex items-center gap-3 font-medium">
            <span className="text-amber-700 font-semibold flex items-center gap-1">
              <Construction className="w-3.5 h-3.5" />
              <span>Website Under Construction</span>
            </span>
            <span>·</span>
            <span>PCI-DSS Compliant</span>
            <span>·</span>
            <span>Business IT & POS Systems</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
