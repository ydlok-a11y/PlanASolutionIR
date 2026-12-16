import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  DollarSign,
  FileSpreadsheet,
  Server,
  Truck,
  UserCheck,
  Users,
} from 'lucide-react';
import { PageRoute } from '../data/catalogData';
import { COMPANY_INFO } from '../data/solutionsData';

interface CrmPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenConsultation: (
    initialNeed?: 'it_only' | 'pos_only' | 'both_bundle' | 'emergency',
    notes?: string
  ) => void;
}

type CrmModuleId = 'leads' | 'payroll' | 'logistics' | 'kpi';

interface CrmModuleInfo {
  id: CrmModuleId;
  label: string;
  title: string;
  summary: string;
  points: string[];
}

const CRM_MODULES: CrmModuleInfo[] = [
  {
    id: 'leads',
    label: 'Customer & Lead Follow-Up',
    title: 'Unified Customer Profiles & Sales Lead Follow-Up',
    summary:
      'Track every customer interaction, quote history, contact preference, and automated sales follow-up reminder in one fast workspace.',
    points: [
      'Complete customer profile linked to orders, notes, and service history',
      'Structured sales lead pipeline with follow-up reminders and owner assignment',
      'Instant lookup across hundreds of thousands of stored records',
    ],
  },
  {
    id: 'payroll',
    label: 'Sales & Sales Payroll',
    title: 'Direct Link Between Sales Records & Sales Payroll',
    summary:
      'Connect closed sales invoices directly to rep commissions, bonus tiers, and sales payroll summaries without manual spreadsheet reconciliation.',
    points: [
      'Automatic commission attribution tied to verified sales records',
      'Configurable tier rules, split commissions, and refund adjustments',
      'Export-ready monthly sales payroll sheets for accounting',
    ],
  },
  {
    id: 'logistics',
    label: 'Logistics & Fulfillment',
    title: 'Integrated Logistics, Dispatch & Delivery Tracking',
    summary:
      'Link confirmed sales orders straight to warehouse picking, delivery scheduling, shipment status, and customer delivery sign-off.',
    points: [
      'Real-time order status from quote approval to dispatch and delivery',
      'Route, carrier, and batch tracking linked directly to customer records',
      'Automatic notification triggers when shipments are delayed or completed',
    ],
  },
  {
    id: 'kpi',
    label: 'KPI Setup & Reports',
    title: 'Custom KPI Setup, Reports & Executive Summaries',
    summary:
      'Define custom business KPIs for sales teams, follow-up speed, and fulfillment—generating clean daily, weekly, and monthly executive summaries.',
    points: [
      'Flexible KPI targets by rep, branch, product line, or lead source',
      'Automated summary reports combining revenue, payroll cost, and delivery rate',
      'One-click CSV/PDF report exports for management review',
    ],
  },
];

export const CrmPage: React.FC<CrmPageProps> = ({
  onNavigate,
  onOpenConsultation,
}) => {
  const [activeModuleId, setActiveModuleId] = useState<CrmModuleId>('leads');
  const activeModule =
    CRM_MODULES.find((m) => m.id === activeModuleId) || CRM_MODULES[0];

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
            <span className="font-bold text-slate-900">Custom CRM</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-bold">
            <button
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Apps & Web Platforms</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <button
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Office Automation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-blue-200/80">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              <span>Custom Business Software</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Single PC Server High-Throughput</span>
              <span aria-hidden="true" className="text-blue-300">·</span>
              <span>Sales, Payroll, Logistics & KPIs</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 text-balance">
              Custom-Built CRM Engineered to Scale With Your Business
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              A custom-built CRM designed to scale smoothly—capable of handling <strong className="text-slate-900 tabular-nums">200,000+ records per month</strong> on a single PC server. Rather than simply storing customer contacts, it links customer records directly to sales records, sales payroll, logistics, sales lead follow-up, and automated KPI reporting and summaries.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() =>
                onOpenConsultation(
                  'both_bundle',
                  'Custom-Built High-Scale CRM Inquiry (200k records/mo, Sales, Payroll, Logistics, KPIs)'
                )
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
            >
              <span>Request Custom CRM Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Key Capacity & Architecture Summary Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <Server className="w-4 h-4" />
              <span>Single-Server Efficiency</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
              200,000+ / mo
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Optimized database indexing and lightweight server architecture allow a single dedicated PC server to process 200,000 monthly records smoothly, while remaining easy to scale up as your team expands.
            </p>
          </div>

          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <Users className="w-4 h-4" />
              <span>End-to-End Linked Records</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900">
              Sales · Payroll · Logistics
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every customer record connects directly to sales transactions, sales rep payroll calculations, delivery logistics, and ongoing sales lead follow-up tasks.
            </p>
          </div>

          <div className="bg-white border border-blue-100 rounded-2xl p-6 space-y-2 shadow-2xs">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <BarChart3 className="w-4 h-4" />
              <span>Reports & KPI Engine</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-900">
              KPI Setup & Summaries
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Configure custom company and rep KPIs once, then generate accurate performance reports and management summaries automatically without manual spreadsheets.
            </p>
          </div>
        </div>

        {/* Interactive CRM Workflow Explorer */}
        <section className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-md shadow-blue-900/5 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Connected CRM Modules
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                One Relational Database Connecting Your Entire Revenue Cycle
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#f0f6fc] border border-blue-200 rounded-xl">
              {CRM_MODULES.map((mod) => (
                <button
                  key={mod.id}
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                    activeModuleId === mod.id
                      ? 'bg-blue-600 text-white shadow-2xs'
                      : 'text-slate-600 hover:text-blue-700 hover:bg-white'
                  }`}
                >
                  {mod.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {activeModule.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeModule.summary}
              </p>

              <ul className="space-y-2.5 pt-2">
                {activeModule.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  onClick={() =>
                    onOpenConsultation(
                      'both_bundle',
                      `Custom CRM Module Inquiry: ${activeModule.title}`
                    )
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-blue-600/20"
                >
                  <span>Discuss Your CRM Workflow</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Connected Data Flow Overview */}
            <div className="lg:col-span-5 bg-[#f5f9fe] border border-blue-100 rounded-xl p-5 space-y-3">
              <div className="text-xs font-bold text-slate-900 uppercase tracking-wider pb-2 border-b border-blue-200/70">
                How Every Record Connects
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-lg bg-white border border-blue-100 flex items-start gap-3">
                  <UserCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Customer & Lead Follow-Up</div>
                    <div className="text-slate-600 mt-0.5">
                      Captures inbound inquiries, follow-up schedules, and account status.
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-blue-100 flex items-start gap-3">
                  <DollarSign className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Sales Records to Sales Payroll</div>
                    <div className="text-slate-600 mt-0.5">
                      Links closed orders directly to rep commissions and payroll runs.
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-blue-100 flex items-start gap-3">
                  <Truck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Sales to Logistics Dispatch</div>
                    <div className="text-slate-600 mt-0.5">
                      Pushes confirmed orders straight into packing, routing, and delivery tracking.
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-white border border-blue-100 flex items-start gap-3">
                  <FileSpreadsheet className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">KPI Setup & Executive Reports</div>
                    <div className="text-slate-600 mt-0.5">
                      Rolls up real-time targets, conversion rates, and monthly summaries.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scaling & Performance Highlights */}
        <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 shadow-sm shadow-blue-900/5 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <Database className="w-4 h-4" />
              <span>Built to Scale Effortlessly</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Starts Fast on a Single PC Server, Expands Whenever You Need
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Avoid paying inflated per-seat SaaS fees as your team grows. Our custom CRM runs lean on your own local PC server or private cloud—handling 200,000+ monthly records today with clean architecture ready to scale across multiple branches or users.
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-700 uppercase tracking-wider">
              <BarChart3 className="w-4 h-4" />
              <span>Tailored Reporting & KPI Governance</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900">
              Custom Dashboards Without Complex Add-Ons
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Because we custom-build the schema around your exact business rules, your KPI definitions, sales payroll formulas, and logistics milestones appear in clean summaries built specifically for how your company operates.
            </p>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-white border border-blue-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Ready to Build Your Own CRM?
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Let Plan A Solution Design Your Custom CRM, Reports & KPI System
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Call {COMPANY_INFO.phone} or email {COMPANY_INFO.email} to review your sales, payroll, logistics, and reporting requirements.
            </p>
          </div>

          <button
            onClick={() =>
              onOpenConsultation(
                'both_bundle',
                'Custom CRM Architecture, Sales/Payroll/Logistics & KPI Reporting Consultation'
              )
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <span>Request Custom CRM Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
