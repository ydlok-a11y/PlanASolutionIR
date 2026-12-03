import React, { useState } from 'react';
import { ShieldCheck, CheckCircle2, RotateCcw, Sparkles } from 'lucide-react';

interface ReadinessAuditProps {
  onCompleteAudit: (score: number, findings: string[]) => void;
}

interface Question {
  id: number;
  title: string;
  subtitle: string;
  options: {
    text: string;
    points: number;
    feedback: string;
  }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    title: 'Internet Redundancy & Payment Failover',
    subtitle: 'What happens to your POS registers and sales when your primary internet provider has an outage?',
    options: [
      {
        text: 'We have an automated cellular backup (LTE) that switches in under 2 seconds without dropping payments.',
        points: 25,
        feedback: 'Excellent redundancy. Your business never loses a sale during ISP blackouts.',
      },
      {
        text: 'We try to turn on smartphone hotspots manually or wait for the cable provider to fix it.',
        points: 10,
        feedback: 'High risk: manual hotspot tethering causes long checkout lines, lost sales, and customer walkouts.',
      },
      {
        text: 'Our store completely halts credit card processing until internet comes back online.',
        points: 0,
        feedback: 'Critical vulnerability: you are losing hundreds to thousands of dollars in downtime every outage.',
      },
    ],
  },
  {
    id: 2,
    title: 'Workstation & Endpoint Cybersecurity',
    subtitle: 'How are employee laptops and company email protected against ransomware and phishing?',
    options: [
      {
        text: 'Managed EDR endpoint security, mandatory Multi-Factor Authentication (MFA), and centralized device MDM.',
        points: 25,
        feedback: 'Strong posture. You meet SOC 2 and cyber-insurance readiness standards.',
      },
      {
        text: 'Standard free consumer antivirus and passwords stored in browser autofill.',
        points: 10,
        feedback: 'Moderate vulnerability: consumer antivirus cannot prevent fileless ransomware or credential harvesting.',
      },
      {
        text: 'No formal security software; staff manage their own laptops without IT oversight.',
        points: 0,
        feedback: 'Critical risk: single employee phishing click could expose all client data and financial accounts.',
      },
    ],
  },
  {
    id: 3,
    title: 'Data Backup & Disaster Recovery',
    subtitle: 'Where is your critical business data, POS catalog, and financial accounting backed up?',
    options: [
      {
        text: 'Immutable daily encrypted cloud snapshots with tested 15-minute recovery.',
        points: 25,
        feedback: 'Top tier. Even physical theft, water damage, or ransomware can be restored same-day.',
      },
      {
        text: 'Occasional manual copy to an external USB hard drive or local server.',
        points: 10,
        feedback: 'Vulnerable: local USB drives get encrypted by ransomware or damaged during office fires.',
      },
      {
        text: 'We do not have a dedicated backup process outside of basic Google Drive / Dropbox.',
        points: 0,
        feedback: 'High data loss risk: accidental file overwrites or deleted folders cannot be recovered easily.',
      },
    ],
  },
  {
    id: 4,
    title: 'Technical Support SLA & Emergency Dispatch',
    subtitle: 'When a register or office computer freezes at 9 AM on a busy weekday, who handles it?',
    options: [
      {
        text: 'Dedicated managed IT provider with guaranteed <15 minute response and on-site dispatch.',
        points: 25,
        feedback: 'Optimal support model. Zero productivity drag on founders or managers.',
      },
      {
        text: 'General 1-800 vendor phone line with 24-48 hour email ticket queues.',
        points: 10,
        feedback: 'Slow response: waiting 24 hours for a register or server fix paralyzes operations.',
      },
      {
        text: 'The owner, manager, or a tech-savvy friend troubleshoots after hours.',
        points: 0,
        feedback: 'Severe founder distraction: leaders spend valuable sales hours googling printer drivers.',
      },
    ],
  },
];

export const ReadinessAudit: React.FC<ReadinessAuditProps> = ({ onCompleteAudit }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const handleSelectOption = (points: number) => {
    const updated = [...selectedAnswers, points];
    setSelectedAnswers(updated);

    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsFinished(true);
    }
  };

  const resetAudit = () => {
    setCurrentStep(0);
    setSelectedAnswers([]);
    setIsFinished(false);
  };

  const totalScore = selectedAnswers.reduce((sum, val) => sum + val, 0);

  const getScoreAssessment = () => {
    if (totalScore >= 80) {
      return {
        level: 'Enterprise Strong',
        color: 'text-emerald-800',
        badgeBg: 'bg-emerald-50 border-emerald-300',
        desc: 'Your infrastructure is well-architected. Plan A Solution can help optimize your ongoing costs and provide advance hardware warranties.',
      };
    } else if (totalScore >= 50) {
      return {
        level: 'Moderate Vulnerability',
        color: 'text-amber-800',
        badgeBg: 'bg-amber-50 border-amber-300',
        desc: 'Your business has noticeable blindspots in payment internet failover or cybersecurity. A single outage or ransomware email could cause major losses.',
      };
    } else {
      return {
        level: 'Critical Operational Risk',
        color: 'text-rose-800',
        badgeBg: 'bg-rose-50 border-rose-300',
        desc: 'Urgent attention needed. Your POS and office IT lack basic failover and recovery safeguards, leaving you open to sudden revenue stops.',
      };
    }
  };

  return (
    <section id="readiness-audit" className="py-16 sm:py-24 bg-[#f0f6fc] border-b border-blue-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-wider uppercase text-emerald-700">
            <ShieldCheck className="w-4 h-4" />
            <span>Self-Service Tech Diagnostic</span>
            <span aria-hidden="true" className="text-blue-300">·</span>
            <span>Takes 60 Seconds</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Is Your Small Business or Startup Tech-Ready?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
            Take our quick 4-question readiness audit to evaluate your network failover, POS security, and helpdesk readiness.
          </p>
        </div>

        {/* Audit Container */}
        <div className="bg-white border border-blue-100 rounded-2xl p-6 sm:p-8 shadow-xl shadow-blue-900/5 relative overflow-hidden">
          {!isFinished ? (
            <div className="space-y-6">
              {/* Progress Indicator */}
              <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-3">
                <span className="font-bold text-slate-700">
                  Question {currentStep + 1} of {QUESTIONS.length}
                </span>
                <span className="font-mono font-bold text-blue-600">
                  {Math.round(((currentStep + 1) / QUESTIONS.length) * 100)}% Complete
                </span>
              </div>

              {/* Question Text */}
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                  {QUESTIONS[currentStep].title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {QUESTIONS[currentStep].subtitle}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {QUESTIONS[currentStep].options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(opt.points)}
                    className="w-full text-left p-4 rounded-xl bg-blue-50/50 border border-blue-200/70 hover:border-blue-600 hover:bg-blue-50 transition-all text-xs sm:text-sm text-slate-800 flex items-start gap-3 group"
                  >
                    <span className="w-5 h-5 rounded-full border border-blue-300 flex items-center justify-center text-[10px] text-blue-700 font-bold group-hover:border-blue-600 group-hover:text-blue-900 shrink-0 mt-0.5 font-mono">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="leading-relaxed font-medium">{opt.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* Results View */
            <div className="space-y-6">
              <div className="text-center space-y-3">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${
                    getScoreAssessment().badgeBg
                  } ${getScoreAssessment().color}`}
                >
                  {getScoreAssessment().level}
                </span>

                <div className="text-4xl sm:text-5xl font-extrabold font-mono text-slate-900">
                  {totalScore} <span className="text-lg text-slate-400 font-sans">/ 100</span>
                </div>

                <p className="text-sm text-slate-600 max-w-lg mx-auto leading-relaxed">
                  {getScoreAssessment().desc}
                </p>
              </div>

              {/* Key Takeaways */}
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 space-y-2 text-xs text-slate-700">
                <div className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                  Recommended Plan A Solution Action Items:
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Install Plan A Secure Gateway with LTE auto-failover to protect daily POS revenue.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Configure centralized endpoint security (EDR) + MFA on all team workstations.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>Establish guaranteed 15-minute emergency helpdesk SLA with Plan A engineers.</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() =>
                    onCompleteAudit(totalScore, [
                      `Score: ${totalScore}/100 (${getScoreAssessment().level})`,
                      getScoreAssessment().desc,
                    ])
                  }
                  className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request Full Onsite Diagnostic Report</span>
                </button>

                <button
                  onClick={resetAudit}
                  className="w-full sm:w-auto py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-colors border border-slate-200"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Retake Test</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
