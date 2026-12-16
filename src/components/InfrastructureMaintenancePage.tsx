import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Cable,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  HardDrive,
  Network,
  Server,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { PageRoute } from '../data/catalogData';
import { COMPANY_INFO } from '../data/solutionsData';

interface InfrastructureMaintenancePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency',
    notes?: string
  ) => void;
}

type MaintenanceTab = 'all' | 'cabling' | 'migration' | 'upkeep';

export const InfrastructureMaintenancePage: React.FC<InfrastructureMaintenancePageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [activeFocus, setActiveFocus] = useState<MaintenanceTab>('all');

  const showCabling = activeFocus === 'all' || activeFocus === 'cabling';
  const showMigration = activeFocus === 'all' || activeFocus === 'migration';
  const showUpkeep = activeFocus === 'all' || activeFocus === 'upkeep';

  return (
    <div className="bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e7f1fb] min-h-[75vh] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb & Cross-Links */}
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
            <span className="font-bold text-slate-900">Infrastructure Maintenance</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold">
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>All IT Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <button
              onClick={() => onNavigate('cctv')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>CCTV & Security</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-blue-200/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>Infrastructure Maintenance</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Structured Cabling & Server Rack Engineering</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Near-Zero Downtime IT Relocation</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
              Enterprise Structured Cabling & Seamless IT Infrastructure Migration
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              An all-in-one IT infrastructure, maintenance, and office relocation service engineered for business expansion and seamless site transitions—built to keep your network stable, organized, and online.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() =>
                onOpenConsultation(
                  'it_only',
                  'Enterprise Structured Cabling & IT Infrastructure Migration Inquiry'
                )
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
            >
              <span>Request Site Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 bg-white border border-blue-200 rounded-xl shadow-2xs overflow-x-auto">
            <button
              onClick={() => setActiveFocus('all')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeFocus === 'all'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
              }`}
            >
              Full Infrastructure Scope
            </button>
            <button
              onClick={() => setActiveFocus('cabling')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeFocus === 'cabling'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
              }`}
            >
              <Cable className="w-3.5 h-3.5" />
              <span>Structured Cabling & Racks</span>
            </button>
            <button
              onClick={() => setActiveFocus('migration')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeFocus === 'migration'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
              }`}
            >
              <Truck className="w-3.5 h-3.5" />
              <span>IT Relocation Fleet</span>
            </button>
            <button
              onClick={() => setActiveFocus('upkeep')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                activeFocus === 'upkeep'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50/70'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Ongoing Maintenance</span>
            </button>
          </div>
        </div>

        {/* Main Enterprise Cabling & Migration Showcase Card */}
        <section className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md shadow-blue-900/5 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-blue-700">
                <span>Enterprise Cabling & Server Room Relocation</span>
                <span aria-hidden="true" className="text-blue-300">·</span>
                <span className="text-slate-600">Near-Zero Downtime Execution</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-balance">
                End-to-End Office Cabling, Rack Buildouts & Zero-Downtime Relocation
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Purpose-built as a one-stop IT infrastructure and operations solution for growing companies and office relocations. Our services cover high-standard structured cabling for new offices alongside physical layout planning and precision cable management for core server racks.
              </p>

              <p className="text-sm text-slate-600 leading-relaxed">
                To eliminate the stress and risk of moving IT assets, we manage complete equipment decommissioning at your legacy site, asset-tagged protective transport, and rapid re-deployment and end-to-end system commissioning at your new office. Through disciplined timeline scheduling and clear network topology planning, we achieve near-zero downtime during your transition—establishing a scalable, low-voltage network foundation for modern business growth.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>New office structured Cat6/Cat6A & fiber low-voltage cabling</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Server rack physical layout, patch panels & tidy cable dressing</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Secure legacy site decommissioning & asset-tagged logistics</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>New office re-commissioning & endpoint workstation readiness</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() =>
                    onOpenConsultation(
                      'both_bundle',
                      'Office Relocation, Structured Cabling & Server Rack Migration Plan'
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
                >
                  <span>Plan Your Office Cabling or Move</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Two Core Pillars */}
            <div className="lg:col-span-5 space-y-4">
              {showCabling && (
                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <Server className="w-4 h-4" />
                    <span>Structured Cabling & Rack Optimization</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    International-standard low-voltage cabling and clean server-rack dressing engineered to optimize hot/cold aisle airflow, thermal dissipation, and clean signal transmission—significantly extending equipment lifespan and network stability.
                  </p>
                </div>
              )}

              {showMigration && (
                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <Truck className="w-4 h-4" />
                    <span>Zero-Downtime IT Relocation Fleet</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Fully managed transition covering legacy site equipment unmounting, complete asset inventory, labeled protective transport, rapid re-installation at your new location, and verified endpoint readiness to minimize business interruption.
                  </p>
                </div>
              )}

              {showUpkeep && (
                <div className="p-5 rounded-xl bg-[#f5f9fe] border border-blue-100 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Preventive Infrastructure Maintenance</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Scheduled rack health checks, UPS battery testing, switch port auditing, patch-panel re-labeling, and firmware maintenance to keep your office network clean, documented, and reliable.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Step-by-Step Migration & Cabling Workflow */}
        <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 shadow-sm shadow-blue-900/5 space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              How We Execute Near-Zero Downtime Migrations
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
              Four-Stage Relocation & Cabling Protocol
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 tabular-nums">
                <Network className="w-4 h-4" />
                <span>01. Topology & Site Blueprint</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Survey & Port Mapping</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Audit existing racks, ISP circuits, VLANs, and workstation counts; design exact drop locations and rack elevation diagrams for the new space.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 tabular-nums">
                <Cable className="w-4 h-4" />
                <span>02. Pre-Move Cabling & Build</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Structured Cabling & Testing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pull and terminate labeled Cat6/Cat6A drops, dress patch panels, verify rack airflow, and pre-stage new internet & failover lines before move weekend.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 tabular-nums">
                <ClipboardCheck className="w-4 h-4" />
                <span>03. Tagged Decommission & Move</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Asset-Tracked Transport</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Safely power down, label every server, switch, firewall, POS terminal, and workstation by desk/rack unit, and transport securely to the new site.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 tabular-nums">
                <HardDrive className="w-4 h-4" />
                <span>04. Re-Commission & Verify</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Endpoint Readiness</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Re-mount core gear, patch every desk and POS station, verify Wi-Fi, printers, VoIP, and cloud sync so your staff log in smoothly on Day 1.
              </p>
            </div>
          </div>
        </div>

        {/* Maintenance Checklist Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-slate-900">Rack Airflow & Thermal Hygiene</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Eliminate tangled patch-cord nests that trap heat. Organized vertical/horizontal cable management keeps switches, NAS units, and firewalls cool.
            </p>
          </div>

          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <Cable className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-slate-900">Clean Labeling & Documentation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every wall jack, patch port, VLAN, and power circuit is clearly labeled with updated network maps handed over to your leadership team.
            </p>
          </div>

          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-3">
              <Wrench className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-extrabold text-slate-900">After-Hours & Weekend Cutovers</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We schedule physical rack cleanups, cable upgrades, and office cutovers outside peak business hours so operations continue smoothly.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Planning an Office Move or Rack Cleanup?
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Schedule an On-Site Cabling & Migration Assessment
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Call {COMPANY_INFO.phone} or email {COMPANY_INFO.email} to coordinate your floor plan, server rack build, or zero-downtime IT relocation.
            </p>
          </div>

          <button
            onClick={() =>
              onOpenConsultation(
                'both_bundle',
                'Infrastructure Maintenance & Office Relocation Assessment'
              )
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book Infrastructure Review</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
