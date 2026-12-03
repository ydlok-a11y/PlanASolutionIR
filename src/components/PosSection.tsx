import React, { useState } from 'react';
import { POS_SOLUTIONS } from '../data/solutionsData';
import {
  ShoppingBag,
  Utensils,
  Smartphone,
  CreditCard,
  CheckCircle2,
  ArrowRight,
  Play,
  WifiOff,
  RefreshCw,
  Cpu,
  Receipt
} from 'lucide-react';

interface PosSectionProps {
  onOpenPosSimulator: () => void;
  onRequestQuote: () => void;
}

export const PosSection: React.FC<PosSectionProps> = ({
  onOpenPosSimulator,
  onRequestQuote,
}) => {
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>('pos-retail');

  const getIcon = (name: string) => {
    switch (name) {
      case 'ShoppingBag':
        return <ShoppingBag className="w-5 h-5 text-cyan-600" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5 text-amber-600" />;
      case 'Smartphone':
        return <Smartphone className="w-5 h-5 text-blue-600" />;
      case 'CreditCard':
        return <CreditCard className="w-5 h-5 text-emerald-600" />;
      default:
        return <ShoppingBag className="w-5 h-5 text-cyan-600" />;
    }
  };

  const activeSolution = POS_SOLUTIONS.find((s) => s.id === selectedSolutionId) || POS_SOLUTIONS[0];

  return (
    <section id="pos-systems" className="py-16 sm:py-24 bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e8f2fc] border-b border-blue-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider uppercase text-cyan-700">
            <span>Modern Point of Sale</span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>Speed, Reliability & Clear Rates</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            High-Performance POS Designed for Real Frontline Speed
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Whether you operate a high-volume cafe, boutique retail store, or mobile pop-up, Plan A POS hardware and software deliver sub-second transactions, inventory precision, and zero-downtime card processing.
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenPosSimulator}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-50 hover:bg-cyan-100 border border-cyan-300 text-cyan-800 text-xs sm:text-sm font-bold transition-all shadow-xs"
            >
              <Play className="w-3.5 h-3.5 fill-cyan-700 text-cyan-700" />
              <span>Click to Launch Interactive POS Register Simulator</span>
            </button>
          </div>
        </div>

        {/* 4 Interactive POS Solution Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {POS_SOLUTIONS.map((sol) => {
            const isSelected = selectedSolutionId === sol.id;
            return (
              <button
                key={sol.id}
                onClick={() => setSelectedSolutionId(sol.id)}
                className={`p-4 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-blue-600 shadow-md shadow-blue-500/10'
                    : 'bg-white/80 border-blue-200 hover:border-blue-400 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-blue-50' : 'bg-slate-50'
                    }`}
                  >
                    {getIcon(sol.iconName)}
                  </div>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                  )}
                </div>
                <div>
                  <h3
                    className={`text-sm font-bold transition-colors ${
                      isSelected ? 'text-blue-900' : 'text-slate-800'
                    }`}
                  >
                    {sol.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-1">
                    {sol.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Solution Feature Spotlight Card */}
        <div className="rounded-2xl bg-white border border-blue-100 p-6 sm:p-8 lg:p-10 mb-12 shadow-lg shadow-blue-900/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-blue-600 uppercase tracking-wider">
                  FEATURE SPOTLIGHT
                </span>
                <span className="text-slate-300">/</span>
                <span className="text-xs text-slate-600 font-semibold">{activeSolution.title}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {activeSolution.subtitle}
              </h3>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {activeSolution.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {activeSolution.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-blue-50/60 border border-blue-100 flex items-start gap-2.5 text-xs text-slate-800"
                  >
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={onRequestQuote}
                  className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/20 transition-all flex items-center gap-2"
                >
                  <span>Request Hardware & Demo for this Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenPosSimulator}
                  className="px-4 py-3 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-slate-700 text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 text-blue-600" />
                  <span>Launch Live Simulator</span>
                </button>
              </div>
            </div>

            {/* Visual Hardware Pairing Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-[#f0f6fc] border border-blue-200 p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-blue-200/80 pb-3">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-600" />
                    <span className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Included Hardware Bundle
                    </span>
                  </div>
                  <span className="text-[11px] text-emerald-700 font-mono font-bold">Plug & Play Ready</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-blue-100 shadow-2xs">
                    <span className="font-bold text-slate-800">Plan A Apex 15.6" Terminal</span>
                    <span className="text-slate-500">Dual Screen Touch</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-blue-100 shadow-2xs">
                    <span className="font-bold text-slate-800">Smart Contactless EMV Reader</span>
                    <span className="text-slate-500">Apple Pay / Tap / Chip</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-blue-100 shadow-2xs">
                    <span className="font-bold text-slate-800">300mm/s Auto-Cut Thermal Printer</span>
                    <span className="text-slate-500">Jam-free roll loading</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-blue-100 shadow-2xs">
                    <span className="font-bold text-slate-800">Heavy Gauge Steel Cash Drawer</span>
                    <span className="text-slate-500">5-Bill / 8-Coin slots</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-blue-100 shadow-2xs">
                    <span className="font-bold text-slate-800">Omni 2D Barcode Scanner</span>
                    <span className="text-slate-500">Phone screen compatible</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-blue-100/60 border border-blue-200 text-[11px] text-slate-700 flex items-start gap-2">
                  <RefreshCw className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-slate-900">Next-Day Advance Replacement:</strong> If any register hardware suffers accidental damage, we overnight a pre-configured replacement before you ship the old one back.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The Offline Reliability Advantage */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl bg-white border border-blue-100 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-3">
              <WifiOff className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Encrypted Offline Store-and-Forward</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              If storms or fiber line cuts knock out your local ISP, Plan A terminals continue securely storing encrypted card tokens locally and settle automatically once back online.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white border border-blue-100 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-3">
              <CreditCard className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Zero Hidden Rate Markups</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Tired of confusing 10-page merchant processor statements? Plan A offers transparent interchange-plus or simple flat rate processing without junk PCI non-compliance fees.
            </p>
          </div>

          <div className="p-5 rounded-xl bg-white border border-blue-100 shadow-xs space-y-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-3">
              <Receipt className="w-4 h-4" />
            </div>
            <h4 className="text-sm font-bold text-slate-900">Unified Accounting & QuickBooks Sync</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Daily sales batches, sales tax liabilities, and payroll tip payouts automatically sync to QuickBooks Online or Xero every midnight without manual spreadsheets.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
