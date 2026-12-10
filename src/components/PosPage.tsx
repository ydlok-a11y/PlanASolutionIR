import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/catalogData';
import { PosAppSection } from './PosAppSection';

interface PosPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency',
    notes?: string
  ) => void;
  onOpenFullscreen: () => void;
}

export const PosPage: React.FC<PosPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenFullscreen,
}) => {
  return (
    <div className="bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e7f1fb] min-h-[75vh]">
      {/* Top Breadcrumb & Cross-Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <span aria-hidden="true" className="text-slate-400">/</span>
            <span className="font-bold text-slate-900">Point of Sale (POS)</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold">
            <button
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>POS Hardware Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>POS Setup Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive POS Application */}
      <PosAppSection
        onOpenConsultation={onOpenConsultation}
        onOpenFullscreen={onOpenFullscreen}
      />
    </div>
  );
};
