import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/solutionsData';
import { Quote, CheckCircle2, Building, Store, Coffee } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  const [activeStudyId, setActiveStudyId] = useState<string>(CASE_STUDIES[0].id);

  const activeStudy = CASE_STUDIES.find((cs) => cs.id === activeStudyId) || CASE_STUDIES[0];

  const getIndustryIcon = (industry: string) => {
    if (industry.includes('Cafe') || industry.includes('Hospitality')) {
      return <Coffee className="w-4 h-4 text-amber-500" />;
    }
    if (industry.includes('Fintech') || industry.includes('Analytics')) {
      return <Building className="w-4 h-4 text-blue-500" />;
    }
    return <Store className="w-4 h-4 text-cyan-500" />;
  };

  return (
    <section id="case-studies" className="py-16 sm:py-24 bg-[#f0f6fc] border-b border-blue-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider uppercase text-blue-700">
            <span>Proven Business Impact</span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>Client Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            How Growing Businesses Scale with Plan A Solution
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            From busy coffee counters to fast-scaling tech companies, see how our unified IT and POS implementations solve real headaches.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {CASE_STUDIES.map((cs) => {
            const isSelected = activeStudyId === cs.id;
            return (
              <button
                key={cs.id}
                onClick={() => setActiveStudyId(cs.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-all ${
                  isSelected
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-600/20'
                    : 'bg-white border-blue-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50/50'
                }`}
              >
                {getIndustryIcon(cs.industry)}
                <span>{cs.clientName}</span>
              </button>
            );
          })}
        </div>

        {/* Active Case Study Spotlight */}
        <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-10 shadow-xl shadow-blue-900/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                  <span>{activeStudy.industry}</span>
                  <span aria-hidden="true" className="text-blue-300">·</span>
                  <span className="text-blue-700 font-bold">{activeStudy.businessSize}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {activeStudy.clientName}
                </h3>
              </div>

              {/* Challenge vs Solution */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-slate-800">
                  <span className="font-bold uppercase tracking-wider text-[11px] text-rose-700 block mb-1">
                    The Challenge:
                  </span>
                  <p className="text-slate-700">{activeStudy.challenge}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-slate-800">
                  <span className="font-bold uppercase tracking-wider text-[11px] text-blue-700 block mb-1">
                    The Plan A Solution:
                  </span>
                  <p className="text-slate-700">{activeStudy.solution}</p>
                </div>
              </div>

              {/* Measurable Results */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Key Business Outcomes:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeStudy.results.map((res, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-blue-50/60 border border-blue-100 flex items-start gap-2 text-xs text-slate-800 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{res}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Quote Card */}
            <div className="lg:col-span-5 bg-gradient-to-br from-blue-900 via-indigo-900 to-blue-950 border border-blue-800 rounded-2xl p-6 sm:p-8 space-y-4 text-white relative shadow-lg shadow-blue-900/15">
              <Quote className="w-10 h-10 text-cyan-400/30 absolute top-4 right-4" />

              <p className="text-sm sm:text-base text-blue-50 italic leading-relaxed pt-2">
                "{activeStudy.quote}"
              </p>

              <div className="pt-4 border-t border-blue-800">
                <div className="font-bold text-white text-sm">{activeStudy.author}</div>
                <div className="text-xs text-blue-200">{activeStudy.role}</div>
                <div className="text-[11px] text-cyan-300 font-semibold mt-0.5">{activeStudy.clientName}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
