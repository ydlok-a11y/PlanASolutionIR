import React, { useState } from 'react';
import { ArrowRight, Laptop, Store, CheckCircle2, Play, Phone, Mail, Wifi, ShieldCheck, PhoneCall, Construction, Layers, Camera, Server, BarChart3, Megaphone } from 'lucide-react';
import { COMPANY_INFO } from '../data/solutionsData';
import { PageRoute } from '../data/catalogData';

interface HeroProps {
  onOpenConsultation: (initialNeed?: 'it_only' | 'pos_only' | 'both_bundle') => void;
  onOpenPosSimulator: () => void;
  onNavigate?: (page: PageRoute) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenConsultation,
  onOpenPosSimulator,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'it' | 'pos'>('all');

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e4effb] border-b border-blue-200/80">
      {/* Background Subtle Gradient & Grid Accent */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[1000px] h-[450px] bg-gradient-to-b from-blue-400/20 via-sky-300/15 to-transparent blur-3xl"></div>
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-300/15 blur-3xl rounded-full"></div>
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-cyan-300/15 blur-3xl rounded-full"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#93c5fd_1px,transparent_1px)] [background-size:24px_24px] opacity-35"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Under Construction Notice Banner */}
        <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-700 shrink-0 mt-0.5 sm:mt-0">
              <Construction className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Website Under Construction
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
                We are currently building and upgrading our new web portal. Our IT services and POS deployments remain fully operational!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-200 text-slate-800 text-xs font-bold hover:bg-amber-50 transition-colors shadow-2xs"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <button
              onClick={() => onOpenConsultation('both_bundle')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs"
            >
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-700">
              <span>Enterprise Reliability</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Small Business & Startup Agility</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>One Dedicated Partner</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Complete <span className="text-blue-600">IT Infrastructure</span> & Modern <span className="text-sky-600">POS Systems</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
              Plan A Solution powers small businesses, startups, retailers, and restaurants with turnkey technical infrastructure: high-speed POS registers, uninterrupted Wi-Fi, cloud workspace migrations, and rapid helpdesk dispatch.
            </p>

            {/* Quick Segmented Controller */}
            <div className="inline-flex p-1 rounded-xl bg-white border border-blue-200 shadow-xs">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'all'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                Startup IT Service
              </button>
              <button
                onClick={() => setActiveTab('it')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'it'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                <Laptop className="w-3.5 h-3.5" />
                <span>Managed IT & Cloud</span>
              </button>
              <button
                onClick={() => setActiveTab('pos')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'pos'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-blue-600'
                }`}
              >
                <Store className="w-3.5 h-3.5" />
                <span>Point of Sale (POS)</span>
              </button>
            </div>

            {/* Dynamic Value Bullets based on Tab */}
            <div className="space-y-2.5 pt-1 text-sm text-slate-700">
              {activeTab === 'all' && (
                <>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>Single point of contact:</strong> Never get caught between a POS vendor and an internet provider arguing whose fault it is.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>Fail-safe payment gateway:</strong> LTE cellular failover keeps checkout stations running during ISP fiber/cable cuts.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>Rapid onboarding:</strong> Complete physical installation & staff training in as little as 48 hours.</span>
                  </div>
                </>
              )}

              {activeTab === 'it' && (
                <>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span><strong>Startup launchpad:</strong> Instant Google Workspace/M365, secure Wi-Fi 6, workstation MDM, and password manager setup.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span><strong>Rapid Response:</strong> Real engineers on the phone who log in and resolve issues before frustration boils over.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span><strong>Ransomware & backup protection:</strong> Automated immutable snapshots with rapid restore capabilities.</span>
                  </div>
                </>
              )}

              {activeTab === 'pos' && (
                <>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span><strong>Dual-screen touch terminals:</strong> Customer-facing screens for instant contactless pay, tips, and digital receipts.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span><strong>Restaurant & retail ready:</strong> Barcode scanning, table management, KDS routing, and inventory tracking.</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" />
                    <span><strong>Honest merchant rates:</strong> Interchange-plus transparency with zero multi-year lock-in traps.</span>
                  </div>
                </>
              )}
            </div>

            {/* Direct Contact Cards */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="p-3.5 rounded-xl bg-white border border-blue-200 hover:border-blue-400 text-slate-800 transition-all shadow-xs flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 group-hover:bg-blue-600 flex items-center justify-center transition-colors">
                  <Phone className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Direct Phone Call</div>
                  <div className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {COMPANY_INFO.phone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="p-3.5 rounded-xl bg-white border border-blue-200 hover:border-blue-400 text-slate-800 transition-all shadow-xs flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-50 group-hover:bg-blue-600 flex items-center justify-center transition-colors">
                  <Mail className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-500 font-medium">Email Inquiries</div>
                  <div className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {COMPANY_INFO.email}
                  </div>
                </div>
              </a>
            </div>

            {/* CTAs & Interactive Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onOpenConsultation(activeTab === 'it' ? 'it_only' : activeTab === 'pos' ? 'pos_only' : 'both_bundle')}
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-lg shadow-blue-600/25 transition-all flex items-center gap-2"
              >
                <span>Request IT or POS Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#/pos"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenPosSimulator();
                }}
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-slate-800 font-bold text-sm border border-blue-200 shadow-xs hover:border-blue-300 transition-all flex items-center gap-2 group"
              >
                <Play className="w-4 h-4 text-blue-600 fill-blue-600" />
                <span>Open POS Page & Live Demo</span>
                <ArrowRight className="w-4 h-4 text-blue-600" />
              </a>
            </div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Frame Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl blur-lg opacity-40"></div>

              {/* Main Card */}
              <div className="relative bg-white border border-blue-100 rounded-2xl overflow-hidden shadow-xl shadow-blue-900/10">
                {/* Visual Image with contextual badges */}
                <div className="relative aspect-video sm:aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={activeTab === 'it' ? COMPANY_INFO.heroImageIt : COMPANY_INFO.heroImagePos}
                    alt={activeTab === 'it' ? "Plan A Managed IT Solutions" : "Plan A Apex POS Hardware Setup"}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>

                  {/* Overlay Tag */}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md border border-blue-100 px-3 py-1 rounded-lg text-xs font-bold text-slate-800 flex items-center gap-2 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span>{activeTab === 'it' ? 'Enterprise Startup IT' : 'Plan A Apex Dual-Screen POS'}</span>
                  </div>

                  <a
                    href="#/pos"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPosSimulator();
                    }}
                    className="absolute bottom-3 right-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1.5 transition-all"
                  >
                    <Play className="w-3 h-3 fill-white" />
                    <span>Open POS Page</span>
                  </a>
                </div>

                {/* Card Specs Summary */}
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {activeTab === 'it' ? 'Managed IT & Network Security' : 'Plan A All-in-One POS Package'}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {activeTab === 'it' ? 'Dedicated helpdesk + automated cloud compliance' : 'Dual-touch screen + receipt printer + cash drawer + direct support'}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold text-emerald-700 px-2 py-1 rounded bg-emerald-50 border border-emerald-200">
                      TURNKEY
                    </span>
                  </div>

                  {/* Grid of Key Features */}
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-100 flex items-start gap-2">
                      <Wifi className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-slate-900">Dual-WAN Failover</div>
                        <div className="text-[11px] text-slate-500">Zero dropped payments</div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-100 flex items-start gap-2">
                      <Laptop className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-slate-900">Workstation Support</div>
                        <div className="text-[11px] text-slate-500">Laptops, Macs, PCs & printers</div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-100 flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-slate-900">PCI-DSS Safe</div>
                        <div className="text-[11px] text-slate-500">End-to-end tokenization</div>
                      </div>
                    </div>

                    <div className="p-2.5 rounded-lg bg-blue-50/70 border border-blue-100 flex items-start gap-2">
                      <PhoneCall className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-bold text-slate-900">Dedicated Line</div>
                        <div className="text-[11px] text-slate-500">Rapid technician response</div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Action */}
                  <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                    <a
                      href="#/pos"
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenPosSimulator();
                      }}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                    >
                      <span>Explore POS App & Systems</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => onOpenConsultation('both_bundle')}
                      className="text-xs font-bold text-slate-700 hover:text-blue-700 flex items-center gap-1"
                    >
                      <span>Inquire Now</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* End-of-Page Quick Page Links */}
        <div className="mt-10 pt-6 border-t border-blue-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-600">
            Looking for complete office automation, Google Workspace, POS, CCTV, webpage, app, and IT support in one place?
          </p>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#/startup-it"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) {
                  onNavigate('startup');
                } else {
                  onOpenConsultation('both_bundle');
                }
              }}
              className="px-5 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-slate-800 font-bold text-sm border border-blue-200 shadow-xs hover:border-blue-300 transition-all inline-flex items-center gap-2 group whitespace-nowrap shrink-0"
            >
              <Layers className="w-4 h-4 text-blue-600" />
              <span>Startup IT Service</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </a>

            <a
              href="#/cctv"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) {
                  onNavigate('cctv');
                } else {
                  onOpenConsultation('it_only');
                }
              }}
              className="px-5 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-slate-800 font-bold text-sm border border-blue-200 shadow-xs hover:border-blue-300 transition-all inline-flex items-center gap-2 group whitespace-nowrap shrink-0"
            >
              <Camera className="w-4 h-4 text-blue-600" />
              <span>CCTV Security Systems</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </a>

            <a
              href="#/infrastructure-maintenance"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) {
                  onNavigate('infrastructure');
                } else {
                  onOpenConsultation('it_only');
                }
              }}
              className="px-5 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-slate-800 font-bold text-sm border border-blue-200 shadow-xs hover:border-blue-300 transition-all inline-flex items-center gap-2 group whitespace-nowrap shrink-0"
            >
              <Server className="w-4 h-4 text-blue-600" />
              <span>Infrastructure Maintenance</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </a>

            <a
              href="#/crm"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) {
                  onNavigate('crm');
                } else {
                  onOpenConsultation('both_bundle');
                }
              }}
              className="px-5 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-slate-800 font-bold text-sm border border-blue-200 shadow-xs hover:border-blue-300 transition-all inline-flex items-center gap-2 group whitespace-nowrap shrink-0"
            >
              <BarChart3 className="w-4 h-4 text-blue-600" />
              <span>Custom CRM</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </a>

            <a
              href="#/one-stop"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) {
                  onNavigate('onestop');
                } else {
                  onOpenConsultation('both_bundle');
                }
              }}
              className="px-5 py-3.5 rounded-xl bg-white hover:bg-blue-50 text-slate-800 font-bold text-sm border border-blue-200 shadow-xs hover:border-blue-300 transition-all inline-flex items-center gap-2 group whitespace-nowrap shrink-0"
            >
              <Megaphone className="w-4 h-4 text-blue-600" />
              <span>One-Stop IT & Marketing</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
