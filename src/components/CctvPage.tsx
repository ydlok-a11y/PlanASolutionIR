import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Building2,
  Camera,
  CheckCircle2,
  Cpu,
  Eye,
  Home,
  Network,
  ShieldCheck,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../data/catalogData';
import { COMPANY_INFO } from '../data/solutionsData';

interface CctvPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency',
    notes?: string
  ) => void;
}

type CctvFilter = 'all' | 'commercial' | 'residential';

export const CctvPage: React.FC<CctvPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [filter, setFilter] = useState<CctvFilter>('all');

  const showCommercial = filter === 'all' || filter === 'commercial';
  const showResidential = filter === 'all' || filter === 'residential';

  return (
    <div className="bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e7f1fb] min-h-[75vh] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb & Sub-page Links */}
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
            <span className="font-bold text-slate-900">CCTV & Security Surveillance</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold">
            <button
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>CCTV Hardware Kits</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Installation & Cabling</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Page Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-blue-200/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>Plan A Solution Surveillance</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Enterprise Multi-Site & GTA Residential</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Zero-Blind-Spot Architecture</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
              Commercial & Residential CCTV Surveillance Solutions
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Unified security camera engineering for high-traffic multi-store commercial operations and detached Greater Toronto Area homes—combining concealed wiring, centralized viewing, AI-ready edge hardware, and instant mobile monitoring.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() =>
                onOpenConsultation(
                  'it_only',
                  'CCTV Site Assessment & Installation Inquiry'
                )
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
            >
              <span>Schedule CCTV Site Survey</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Solution Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-blue-200 rounded-xl shadow-2xs">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'all'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
              }`}
            >
              All CCTV Solutions
            </button>
            <button
              onClick={() => setFilter('commercial')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'commercial'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Enterprise & Retail Fleet</span>
            </button>
            <button
              onClick={() => setFilter('residential')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                filter === 'residential'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>GTA Residential & Multi-Zone</span>
            </button>
          </div>

          <div className="text-xs text-slate-600 font-medium tabular-nums">
            Showing {filter === 'all' ? '2 complete architectures' : '1 selected architecture'}
          </div>
        </div>

        {/* Section 1: Enterprise-Scale Distributed Commercial CCTV */}
        {showCommercial && (
          <section className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md shadow-blue-900/5 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
                  <span>01. Commercial & Multi-Branch Surveillance</span>
                  <span aria-hidden="true" className="text-blue-300">·</span>
                  <span className="text-slate-600">AI-Ready Architecture</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
                  Enterprise-Scale Distributed CCTV Infrastructure & Network Centralization
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  An industrial-grade, zero-blind-spot surveillance ecosystem built for high-density, high-traffic commercial spaces—including large food markets, chain storefronts, cold-storage retail, and busy distribution floors. Engineered to handle crowded layouts, blind spots, and demanding temperatures with continuous HD monitoring.
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Using optimized cross-network streaming, live video feeds from multi-branch retail fleets route back to your headquarters control view with minimal latency. Its native AI-Ready design supports future Edge AI computer vision upgrades for automated theft deterrence and anomaly alerts.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Zero-blind-spot coverage across aisles, counters, and storage bays</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Hardware rated for humid, high-heat, and cold-room retail spaces</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>H.265+ bandwidth optimization for smooth multi-site HQ viewing</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Ready for Edge AI loss-prevention and motion analytics</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() =>
                      onOpenConsultation(
                        'both_bundle',
                        'Commercial Multi-Site CCTV & Centralized HQ Surveillance Inquiry'
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
                  >
                    <span>Request Commercial CCTV Proposal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Core Commercial Pillars */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider tabular-nums">
                    <Building2 className="w-4 h-4" />
                    <span>100+ Nodes Fleet Deployment</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Proven multi-store rollout capability supporting over 100 physical retail nodes. Built to operate reliably inside humid, temperature-extreme, and high-traffic commercial venues with full-scene visibility.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <Network className="w-4 h-4" />
                    <span>Headquarters Centralization Flow</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Highly tuned H.265+ encoding streams crisp multi-channel ultra-HD feeds back to head office over standard business broadband—empowering centralized multi-branch management.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <Cpu className="w-4 h-4" />
                    <span>AI-Ready Edge Compatibility</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Clean network segmentation and modern IP camera feeds allow seamless future upgrades to Edge AI computer vision for automated store theft prevention and anomaly detection.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Section 2: Residential Edge IoT Security & Multi-Zone Surveillance */}
        {showResidential && (
          <section className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md shadow-blue-900/5 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
                  <span>02. GTA Detached Home & Property Security</span>
                  <span aria-hidden="true" className="text-blue-300">·</span>
                  <span className="text-slate-600">Concealed In-Wall Craftsmanship</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
                  Residential Edge IoT Security & Multi-Zone Surveillance Integration
                </h2>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Designed specifically for Greater Toronto Area (GTA) detached homes in response to rising auto theft and residential break-ins. Full perimeter coverage protects driveways, garages, exterior blind spots, and independently zoned **Basement Separate Entrances**.
                </p>

                <p className="text-sm text-slate-600 leading-relaxed">
                  Paired with next-generation HD smart doorbells and two-way video intercoms, homeowners can check real-time activity from their phone anywhere. Our installers strictly perform concealed in-wall wiring with clean interior finish restoration—preserving your home's aesthetics with zero visible wire clutter.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Continuous garage, driveway & exterior blind-spot monitoring</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Independent security zoning for basement separate entrances</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Concealed in-wall Cat6 wiring & clean interior restoration</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Two-way smart video doorbell & instant phone alerts</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() =>
                      onOpenConsultation(
                        'it_only',
                        'Residential Multi-Zone CCTV & Smart Doorbell Inquiry (GTA)'
                      )
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
                  >
                    <span>Request Home CCTV Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Core Residential Pillars */}
              <div className="lg:col-span-5 space-y-4">
                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Multi-Zone Perimeter Defense</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Cleanly segments distinct security zones across the main residence, rented basement unit, and separate garage—delivering continuous HD recording and resilient edge storage.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <Smartphone className="w-4 h-4" />
                    <span>Ultra-Low Latency Mobile Fleet</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Optimized local and international packet routing ensures instant mobile app live playback, rapid motion push alerts, and smooth two-way video doorbell intercom calls.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <Wrench className="w-4 h-4" />
                    <span>Concealed Wiring & Clean Finish</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Precision in-wall cable routing with thoughtful interior touch-up restoration keeps cameras discreet, weatherproof, and tamper-resistant without exposed conduit.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Shared Technical Highlights Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <Camera className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-slate-900">4K PoE & Color Night Vision</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Wide-dynamic-range lenses capture clear license plates, faces, and counter transactions even in backlit doorways or low-light driveways.
            </p>
          </div>

          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <Eye className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-slate-900">Local NVR + Zero Mandatory Fees</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Keep encrypted recordings on-site on dedicated NVR/edge storage you own, with remote mobile viewing and no mandatory per-camera monthly cloud fees.
            </p>
          </div>

          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <Bell className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-slate-900">Direct Network Integration</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Cameras live on an isolated security VLAN configured alongside your business or home router for rock-solid reliability and privacy.
            </p>
          </div>
        </div>

        {/* Bottom Contact Callout */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Need a Site Walkthrough?
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Protect Your Business Fleet or GTA Home With Plan A Solution
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Call {COMPANY_INFO.phone} or email {COMPANY_INFO.email} to book a camera layout review and wiring estimate.
            </p>
          </div>

          <button
            onClick={() =>
              onOpenConsultation('both_bundle', 'CCTV Site Walkthrough & Estimate Request')
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book Site Walkthrough</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
