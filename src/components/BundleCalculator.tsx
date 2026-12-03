import React, { useState } from 'react';
import { Calculator, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { BusinessType } from '../types';

interface BundleCalculatorProps {
  onApplyConfig: (config: {
    businessType: BusinessType;
    posCount: number;
    mobileCount: number;
    workstationsCount: number;
    includeLteFailover: boolean;
    tier: 'starter' | 'pro' | 'enterprise';
    estimatedMonthly: number;
    estimatedHardware: number;
  }) => void;
}

export const BundleCalculator: React.FC<BundleCalculatorProps> = ({ onApplyConfig }) => {
  const [businessType, setBusinessType] = useState<BusinessType>('retail');
  const [posCount, setPosCount] = useState<number>(2);
  const [mobileCount, setMobileCount] = useState<number>(1);
  const [workstationsCount, setWorkstationsCount] = useState<number>(8);
  const [includeLteFailover, setIncludeLteFailover] = useState<boolean>(true);
  const [supportTier, setSupportTier] = useState<'starter' | 'pro' | 'enterprise'>('pro');

  // Pricing formula
  const posStationCost = 899;
  const mobileUnitCost = 449;
  const lteGatewayCost = includeLteFailover ? 349 : 0;
  const rawHardwareTotal = posCount * posStationCost + mobileCount * mobileUnitCost + lteGatewayCost;

  // Monthly support estimates
  const perPcRate = supportTier === 'starter' ? 39 : supportTier === 'pro' ? 65 : 89;
  const perPosRate = supportTier === 'starter' ? 49 : supportTier === 'pro' ? 69 : 89;
  const lteMonthlyRate = includeLteFailover ? 25 : 0;

  const rawMonthlyTotal =
    workstationsCount * perPcRate + (posCount + mobileCount) * perPosRate + lteMonthlyRate;

  const hasBundle = (posCount > 0 || mobileCount > 0) && workstationsCount > 0;
  const discountMultiplier = hasBundle ? 0.85 : 1.0;
  const finalMonthly = Math.round(rawMonthlyTotal * discountMultiplier);

  // Downtime ROI estimate
  const estimatedDowntimeHoursSaved = Math.round((posCount * 14 + workstationsCount * 3.5) * 1.2);
  const estimatedRevenueProtected = Math.round(estimatedDowntimeHoursSaved * 185);

  const handleApply = () => {
    onApplyConfig({
      businessType,
      posCount,
      mobileCount,
      workstationsCount,
      includeLteFailover,
      tier: supportTier,
      estimatedMonthly: finalMonthly,
      estimatedHardware: rawHardwareTotal,
    });
  };

  return (
    <section id="bundle-calculator" className="py-16 sm:py-24 bg-gradient-to-b from-[#eaf3fd] via-[#f0f6fc] to-[#e4effb] border-b border-blue-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-700">
            <Calculator className="w-4 h-4" />
            <span>Interactive Estimator</span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>Transparent Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Calculate Your Custom IT & POS Investment
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            No surprise invoices. Configure your exact hardware requirements and team size below to see estimated upfront and ongoing managed support costs.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Inputs */}
          <div className="lg:col-span-7 bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-md shadow-blue-900/5">
            {/* 1. Business Category */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                1. Select Business Sector
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'retail', label: 'Retail Store' },
                  { id: 'restaurant', label: 'Cafe & Dining' },
                  { id: 'startup', label: 'Tech Startup' },
                  { id: 'service', label: 'Professional / Clinic' },
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setBusinessType(type.id as BusinessType)}
                    className={`py-2 px-3 text-xs font-bold rounded-xl border text-center transition-all ${
                      businessType === type.id
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                        : 'bg-white border-blue-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Countertop Dual-Screen POS Stations */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Countertop POS Terminals (Apex 15.6")
                </label>
                <span className="text-sm font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                  {posCount} {posCount === 1 ? 'Station' : 'Stations'}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="8"
                step="1"
                value={posCount}
                onChange={(e) => setPosCount(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>0</span>
                <span>2</span>
                <span>4</span>
                <span>6</span>
                <span>8+ stations</span>
              </div>
            </div>

            {/* 3. Mobile Handheld POS Units */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Mobile Handhelds (Pocket Go w/ Built-In Printer)
                </label>
                <span className="text-sm font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                  {mobileCount} {mobileCount === 1 ? 'Unit' : 'Units'}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="6"
                step="1"
                value={mobileCount}
                onChange={(e) => setMobileCount(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>0</span>
                <span>2</span>
                <span>4</span>
                <span>6 units</span>
              </div>
            </div>

            {/* 4. Team Workstations for IT & Cybersecurity Support */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Employee Laptops / Desktops Needing Managed IT Support
                </label>
                <span className="text-sm font-mono font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                  {workstationsCount} Devices
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                step="1"
                value={workstationsCount}
                onChange={(e) => setWorkstationsCount(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>1 user</span>
                <span>15 users</span>
                <span>30 users</span>
                <span>50+ users</span>
              </div>
            </div>

            {/* 5. Add-on: LTE Internet Failover */}
            <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100 flex items-center justify-between">
              <div className="space-y-0.5 pr-2">
                <span className="text-xs font-bold text-slate-900 block">
                  Automatic 4G/5G LTE Failover Gateway
                </span>
                <span className="text-[11px] text-slate-600 block">
                  Keep credit card authorizations live even if local fiber or cable goes down.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeLteFailover}
                  onChange={(e) => setIncludeLteFailover(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>

            {/* 6. Support SLA Tier */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block">
                Support & SLA Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setSupportTier('starter')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    supportTier === 'starter'
                      ? 'bg-blue-50 border-blue-600'
                      : 'bg-white border-blue-200 text-slate-600 hover:border-blue-300'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">Essential</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Business hours helpdesk</div>
                </button>
                <button
                  onClick={() => setSupportTier('pro')}
                  className={`p-3 rounded-xl border text-left transition-all relative ${
                    supportTier === 'pro'
                      ? 'bg-blue-50 border-blue-600 shadow-xs'
                      : 'bg-white border-blue-200 text-slate-600 hover:border-blue-300'
                  }`}
                >
                  <div className="text-xs font-bold text-blue-700 flex items-center justify-between">
                    <span>Pro Care</span>
                    <Sparkles className="w-3 h-3 text-cyan-600" />
                  </div>
                  <div className="text-[10px] text-slate-600 mt-0.5">24/7 priority & backups</div>
                </button>
                <button
                  onClick={() => setSupportTier('enterprise')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    supportTier === 'enterprise'
                      ? 'bg-blue-50 border-blue-600'
                      : 'bg-white border-blue-200 text-slate-600 hover:border-blue-300'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">Elite 24/7</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">Dedicated engineer</div>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Price & ROI Summary */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gradient-to-b from-blue-900 via-indigo-900 to-blue-950 text-white border border-blue-700/60 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl shadow-blue-900/20 relative overflow-hidden">
              <div className="flex items-center justify-between border-b border-blue-800/80 pb-4">
                <div>
                  <span className="text-xs font-mono font-bold text-cyan-300 uppercase tracking-wider block">
                    ESTIMATED INVESTMENT
                  </span>
                  <h3 className="text-xl font-bold text-white">Your Custom Stack</h3>
                </div>
                {hasBundle && (
                  <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-xs font-bold">
                    15% Bundle Savings
                  </span>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-4">
                {/* Monthly Managed Support */}
                <div className="p-4 rounded-xl bg-blue-950/70 border border-blue-800/60">
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="text-xs font-semibold text-blue-200">
                      Ongoing Managed IT & POS Plan:
                    </span>
                    <div className="text-right">
                      <span className="text-3xl font-extrabold text-white font-mono">
                        ${finalMonthly}
                      </span>
                      <span className="text-xs text-blue-300">/mo</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-blue-200/80">
                    Includes 24/7 rapid helpdesk, software licenses, remote monitoring, and hardware advance replacement warranty.
                  </p>
                </div>

                {/* Hardware Upfront Option */}
                <div className="p-4 rounded-xl bg-blue-950/70 border border-blue-800/60 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold text-blue-200 block">
                      Hardware Purchase (Total):
                    </span>
                    <span className="text-[11px] text-blue-300/80">
                      Or opt for $0 upfront hardware lease on approved credit
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-xl font-bold text-white font-mono">
                      ${rawHardwareTotal.toLocaleString()}
                    </span>
                    <span className="text-[10px] text-blue-300 block">one-time</span>
                  </div>
                </div>
              </div>

              {/* ROI & Downtime Prevention Metric */}
              <div className="p-4 rounded-xl bg-blue-950/90 border border-cyan-500/40 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-cyan-300 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Business Continuity Impact</span>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                  <div>
                    <div className="text-blue-200 text-[11px]">Est. Downtime Prevented:</div>
                    <div className="text-white font-mono font-bold text-base mt-0.5">
                      ~{estimatedDowntimeHoursSaved} hrs/year
                    </div>
                  </div>
                  <div>
                    <div className="text-blue-200 text-[11px]">Protected Revenue:</div>
                    <div className="text-emerald-400 font-mono font-bold text-base mt-0.5">
                      +${estimatedRevenueProtected.toLocaleString()}/yr
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Step Button */}
              <button
                onClick={handleApply}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all flex items-center justify-center gap-2 group"
              >
                <span>Lock In This Configuration & Request Proposal</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="text-center text-[11px] text-blue-200/80">
                Zero multi-year lock-in traps · Written quote sent within 2 hours
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
