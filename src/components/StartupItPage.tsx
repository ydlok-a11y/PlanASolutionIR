import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Cloud,
  Globe,
  Laptop,
  Mail,
  Network,
  Router,
  ShieldCheck,
  Smartphone,
  Store,
} from 'lucide-react';
import { PageRoute } from '../data/catalogData';
import { COMPANY_INFO } from '../data/solutionsData';

interface StartupItPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency',
    notes?: string
  ) => void;
}

type StartupStage = 'solo' | 'growing' | 'storefront';

interface InfrastructureArea {
  id: string;
  number: string;
  title: string;
  category: string;
  googleFocus: string;
  whatWeAnalyze: string;
  whatWeDeliver: string[];
  recommendedFor: StartupStage[];
}

const INFRASTRUCTURE_AREAS: InfrastructureArea[] = [
  {
    id: 'google-workspace-email',
    number: '01',
    title: 'Google Workspace & Business Email',
    category: 'Core Google Ecosystem',
    googleFocus: 'Google Workspace, Gmail for Business, Google Drive, Meet & Admin Console',
    whatWeAnalyze:
      'Domain DNS records (MX, SPF, DKIM, DMARC), team email aliases, shared folder structure, and user permission policies so company communications are secure from Day 1.',
    whatWeDeliver: [
      'Custom @yourcompany.com email provisioned on Google Workspace',
      'Shared Google Drive hierarchy with role-based access and external sharing controls',
      'Google Admin Console setup with mandatory 2-Step Verification and device policies',
      'Email routing, group aliases (sales@, support@, info@), and calendar scheduling',
    ],
    recommendedFor: ['solo', 'growing', 'storefront'],
  },
  {
    id: 'google-presence-cloud',
    number: '02',
    title: 'Google Business Profile, Analytics & Cloud Tools',
    category: 'Google Growth & Cloud',
    googleFocus: 'Google Business Profile, GA4, Search Console, Google Cloud & Firebase',
    whatWeAnalyze:
      'How customers discover your startup on Google Search and Maps, how website conversions are tracked, and what cloud storage or authentication services your tools require.',
    whatWeDeliver: [
      'Google Business Profile verification, service categories, hours, and Maps pin setup',
      'Google Analytics 4 (GA4) and Google Search Console indexing configured cleanly',
      'Google Cloud & Firebase database/authentication setup for customer portals and forms',
      'Google Forms & Workspace automations for leads, quotes, and intake workflows',
    ],
    recommendedFor: ['solo', 'growing', 'storefront'],
  },
  {
    id: 'webpage-domain',
    number: '03',
    title: 'Webpage, Domain & DNS Architecture',
    category: 'Web Presence',
    googleFocus: 'Cloud DNS, HTTPS SSL, Google Tag & Search Indexing',
    whatWeAnalyze:
      'Domain registrar setup, DNS reliability, page speed, mobile layout, and lead capture workflows to make sure your public webpage converts visitors reliably.',
    whatWeDeliver: [
      'Custom domain purchase/transfer, DNS management, and SSL certificate automation',
      'Fast responsive business webpage or multi-page company site tailored to your brand',
      'Integrated quote forms, click-to-call phone routing, and email lead notifications',
      'Clean page metadata and Search Console sitemap submission',
    ],
    recommendedFor: ['solo', 'growing', 'storefront'],
  },
  {
    id: 'router-network',
    number: '04',
    title: 'Router, Wi-Fi & Network Structure',
    category: 'Connectivity & Topology',
    googleFocus: 'Secure VLAN Segmentation, Dual-WAN Failover & Cloud Access Rules',
    whatWeAnalyze:
      'Office or storefront floor plan, ISP bandwidth needs, router placement, Ethernet drop locations, and network isolation between staff devices, POS, CCTV, and guests.',
    whatWeDeliver: [
      'Commercial router & firewall configuration with automatic LTE cellular failover',
      'Structured Cat6 cabling blueprint and ceiling/wall Wi-Fi 6 access point coverage',
      'Separate VLANs for office PCs, POS registers, security cameras, and guest Wi-Fi',
      'Port mapping, static internal IPs for printers/NVRs, and clean network labeling',
    ],
    recommendedFor: ['growing', 'storefront'],
  },
  {
    id: 'pos-payments',
    number: '05',
    title: 'POS & Storefront Payment Setup',
    category: 'Point of Sale',
    googleFocus: 'Google Pay Contactless, Cloud Sync & Accounting Integration',
    whatWeAnalyze:
      'Checkout throughput, counter layout, receipt/kitchen printing paths, inventory sync, and offline payment resilience before your launch day.',
    whatWeDeliver: [
      'Dual-screen countertop or handheld POS terminals with Google Pay & Apple Pay tap',
      'Menu, barcode SKU, tax rate, and receipt template configuration',
      'Dedicated isolated POS network path with offline store-and-forward safeguard',
      'Hands-on owner and staff register training prior to opening',
    ],
    recommendedFor: ['storefront'],
  },
  {
    id: 'mobile-web-app',
    number: '06',
    title: 'Mobile App & Custom Web Applications',
    category: 'Software & Apps',
    googleFocus: 'Firebase Auth/Firestore, Google Cloud Run & Android/iOS PWAs',
    whatWeAnalyze:
      'Manual workflows that slow down your startup—booking, ordering, customer accounts, or internal tracking—to design a practical web or mobile app scope.',
    whatWeDeliver: [
      'Mobile-friendly web apps and installable Android/iOS customer or staff apps',
      'Google Sign-In authentication and real-time cloud database sync via Firebase',
      'Admin dashboards for viewing customer orders, bookings, and service inquiries',
      'API integrations connecting your app with email, POS, and billing workflows',
    ],
    recommendedFor: ['solo', 'growing', 'storefront'],
  },
  {
    id: 'workstations-cctv-automation',
    number: '07',
    title: 'Workstations, CCTV & Office Automation',
    category: 'Daily Operations',
    googleFocus: 'ChromeOS / Windows / Mac Provisioning & Google Workspace Automations',
    whatWeAnalyze:
      'Employee hardware requirements, security camera blind spots, printer sharing, and repetitive admin tasks across billing, documents, and onboarding.',
    whatWeDeliver: [
      'Laptop, desktop, and Chromebook setup linked to your Google Workspace accounts',
      '4K PoE CCTV installation and encrypted mobile remote-view configuration',
      'Office automation linking digital forms, invoicing, shared drives, and email alerts',
      'Ongoing PC support and IT consulting as your startup hires and scales',
    ],
    recommendedFor: ['growing', 'storefront'],
  },
];

const STAGE_OPTIONS: { id: StartupStage; label: string; subtitle: string }[] = [
  { id: 'solo', label: 'New Founder / 1–5 Staff', subtitle: 'Digital launch, Google email, webpage & app' },
  { id: 'growing', label: 'Growing Office / 6–25 Staff', subtitle: 'Full Google Workspace, office network & automation' },
  { id: 'storefront', label: 'Retail / Cafe / Clinic Launch', subtitle: 'POS, router/Wi-Fi, CCTV, webpage & Google stack' },
];

export const StartupItPage: React.FC<StartupItPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [stage, setStage] = useState<StartupStage>('growing');
  const [selectedAreaIds, setSelectedAreaIds] = useState<string[]>([
    'google-workspace-email',
    'google-presence-cloud',
    'webpage-domain',
    'router-network',
  ]);

  const handleStageSelect = (nextStage: StartupStage) => {
    setStage(nextStage);
    const recommended = INFRASTRUCTURE_AREAS.filter((a) =>
      a.recommendedFor.includes(nextStage)
    ).map((a) => a.id);
    setSelectedAreaIds(recommended);
  };

  const toggleArea = (id: string) => {
    setSelectedAreaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedAreas = useMemo(
    () => INFRASTRUCTURE_AREAS.filter((area) => selectedAreaIds.includes(area.id)),
    [selectedAreaIds]
  );

  const stageLabel = STAGE_OPTIONS.find((s) => s.id === stage)?.label || stage;

  const getAreaIcon = (id: string) => {
    if (id === 'google-workspace-email') return <Mail className="w-5 h-5 text-blue-600" />;
    if (id === 'google-presence-cloud') return <Cloud className="w-5 h-5 text-blue-600" />;
    if (id === 'webpage-domain') return <Globe className="w-5 h-5 text-blue-600" />;
    if (id === 'router-network') return <Router className="w-5 h-5 text-blue-600" />;
    if (id === 'pos-payments') return <Store className="w-5 h-5 text-blue-600" />;
    if (id === 'mobile-web-app') return <Smartphone className="w-5 h-5 text-blue-600" />;
    return <Laptop className="w-5 h-5 text-blue-600" />;
  };

  const buildProposalNotes = () => {
    const names = selectedAreas.map((a) => a.title).join(', ');
    return `Startup IT Infrastructure Analysis (${stageLabel}). Focus areas: ${names || 'Full startup assessment'}.`;
  };

  return (
    <div className="bg-gradient-to-b from-[#e8f2fc] via-[#f0f6fc] to-[#e7f1fb] min-h-[75vh] py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb & Sub-page Switch */}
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
            <span className="font-bold text-slate-900">Startup IT & Google Services</span>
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
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Hardware & POS Products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-blue-200/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>Startup IT Infrastructure Analysis</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Google Ecosystem Specialists</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>End-to-End Business Launch</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
              Complete IT Planning & Google Setup for New Startups
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Starting a business involves dozens of technical decisions—business email, Google Workspace, webpage, router, network structure, POS, and mobile apps. We analyze what your startup actually needs and build the entire foundation for you.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenConsultation('both_bundle', buildProposalNotes())}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
            >
              <span>Request Startup IT Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* How We Help Startups — 4-Step Analysis Process */}
        <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 shadow-sm shadow-blue-900/5 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Our Startup Launch Methodology
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                From Infrastructure Analysis to Day-1 Operations
              </h2>
            </div>
            <span className="text-xs text-slate-500 font-medium">
              Built primarily around reliable Google business & cloud services
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 tabular-nums">
                <Network className="w-4 h-4" />
                <span>01. Analyze Needs</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">IT & Floor-Plan Audit</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                We review your headcount, location, internet options, and tools to map out email, network, webpage, POS, and app requirements without overspending.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 tabular-nums">
                <Mail className="w-4 h-4" />
                <span>02. Google Core Setup</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Google Workspace & Cloud</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Provision custom business email, shared Google Drives, Meet, Calendar, Google Business Profile, Analytics, and secure Google Sign-In authentication.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 tabular-nums">
                <Router className="w-4 h-4" />
                <span>03. Network & Digital Build</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Routers, Web, POS & Apps</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Install commercial routers with LTE backup, segment Wi-Fi VLANs, launch your company webpage or mobile app, and configure countertop POS stations.
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-700 tabular-nums">
                <ShieldCheck className="w-4 h-4" />
                <span>04. Handover & Support</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Training & Ongoing Care</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Train your founding team on every tool, document passwords and network diagrams clearly, and stay on call for PC and IT support as you grow.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Startup Infrastructure Analyzer */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 shadow-md shadow-blue-900/5 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div className="space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Interactive Startup Scope Builder
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Choose Your Startup Profile & Infrastructure Checklist
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Select your business stage to load a recommended starter stack, then toggle any specific IT areas you want us to analyze and set up.
              </p>
            </div>

            <div className="text-xs font-bold text-slate-700 tabular-nums shrink-0">
              {selectedAreas.length} of {INFRASTRUCTURE_AREAS.length} areas selected
            </div>
          </div>

          {/* Startup Stage Selector */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {STAGE_OPTIONS.map((opt) => {
              const isSelected = stage === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleStageSelect(opt.id)}
                  className={`p-4 rounded-xl border text-left transition-colors ${
                    isSelected
                      ? 'bg-blue-50 border-blue-600 shadow-2xs'
                      : 'bg-[#f8fbff] border-blue-100 hover:border-blue-300'
                  }`}
                >
                  <div className="text-sm font-extrabold text-slate-900">{opt.label}</div>
                  <div className="text-xs text-slate-600 mt-1">{opt.subtitle}</div>
                </button>
              );
            })}
          </div>

          {/* Checklist Summary Bar */}
          <div className="p-4 sm:p-5 rounded-xl bg-[#f0f6fc] border border-blue-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-bold text-blue-800 uppercase tracking-wider">
                Your Startup IT Analysis Scope
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-800">
                {selectedAreas.length > 0
                  ? selectedAreas.map((a) => a.title).join(' · ')
                  : 'Select one or more infrastructure cards below to build your startup IT roadmap.'}
              </p>
            </div>
            <button
              onClick={() =>
                onOpenConsultation(
                  selectedAreas.some((a) => a.id === 'pos-payments') ? 'both_bundle' : 'it_only',
                  buildProposalNotes()
                )
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Get Free Startup Assessment</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Detailed Startup Infrastructure Modules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {INFRASTRUCTURE_AREAS.map((area) => {
            const isSelected = selectedAreaIds.includes(area.id);
            const isRecommended = area.recommendedFor.includes(stage);
            return (
              <article
                key={area.id}
                className={`bg-white rounded-2xl p-6 sm:p-7 border transition-colors flex flex-col justify-between gap-5 shadow-sm shadow-blue-900/5 ${
                  isSelected
                    ? 'border-blue-500 ring-1 ring-blue-500/20'
                    : 'border-blue-100 hover:border-blue-300'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tabular-nums">
                        <span className="text-blue-700">
                          {area.number}. {area.category}
                        </span>
                        {isRecommended && (
                          <>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="text-emerald-700">Recommended for your stage</span>
                          </>
                        )}
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                        {area.title}
                      </h3>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
                      {getAreaIcon(area.id)}
                    </div>
                  </div>

                  {/* Google Ecosystem Highlight */}
                  <div className="p-3 rounded-xl bg-[#f5f9fe] border border-blue-100 text-xs text-slate-700">
                    <span className="font-bold text-blue-800">Google Services & Stack: </span>
                    <span>{area.googleFocus}</span>
                  </div>

                  <div className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <strong className="text-slate-800">What we analyze: </strong>
                    {area.whatWeAnalyze}
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {area.whatWeDeliver.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => toggleArea(area.id)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-blue-50 border-blue-500 text-blue-700'
                        : 'bg-white border-blue-200 text-slate-700 hover:bg-blue-50/70'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Included in My Plan</span>
                      </>
                    ) : (
                      <span>Include in My Plan</span>
                    )}
                  </button>

                  <button
                    onClick={() =>
                      onOpenConsultation(
                        area.id === 'pos-payments' ? 'pos_only' : 'it_only',
                        `Startup IT Inquiry: ${area.title} (${stageLabel})`
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0"
                  >
                    <span>Ask About This Area</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Direct Help Banner */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Launching Soon?
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Talk Directly With Our Startup IT & Google Setup Engineers
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Call us at {COMPANY_INFO.phone} or email {COMPANY_INFO.email} to review your email, domain, network structure, webpage, POS, or mobile app plans.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onOpenConsultation('both_bundle', buildProposalNotes())}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Book Startup Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('pos')}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-blue-50 border border-blue-200 text-slate-800 text-xs font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Try Live POS App</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
