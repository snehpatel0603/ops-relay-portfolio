import React from 'react';
import { 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  FileCheck, 
  Users, 
  AlertTriangle, 
  Sparkles,
  ShieldCheck,
  ArrowDownRight,
  ArrowUpRight
} from 'lucide-react';
import { TEAM_MEMBERS, KAIZEN_QUEUE } from '../data/mockData';

export default function ManagerAnalytics() {
  const metrics = [
    {
      title: 'Avg. Onboarding Velocity',
      current: '2.4 Days',
      previous: '21 Days',
      improvement: '-88% lead time',
      trend: 'down',
      description: 'Time from new hire Day 1 to first independent task completion'
    },
    {
      title: 'Weekly Time Saved',
      current: '18.5 hrs',
      previous: '0 hrs',
      improvement: '+18.5 hrs/week',
      trend: 'up',
      description: 'Time recovered from searching, verifying, and answering repetitive link requests'
    },
    {
      title: 'Template First-Time Pass Rate',
      current: '96%',
      previous: '68%',
      improvement: '+28% compliance',
      trend: 'up',
      description: 'Briefing notes and SOWs accepted on first review without template formatting rework'
    },
    {
      title: 'File Redundancy Rate',
      current: '0 Copies',
      previous: '14+ copies/team',
      improvement: '100% federated',
      trend: 'down',
      description: 'Zero duplicated files or shadow SharePoint folders; links to authoritative sources'
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 py-6 text-slate-800">
      
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                Branch Efficiency & Knowledge Health Analytics
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                Continuous Improvement
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1">
              Live operational metrics showing administrative burden reduction across the Enterprise Digital Platforms Branch.
            </p>
          </div>

          <div className="flex items-center space-x-2 text-xs text-slate-500 bg-slate-50 p-2 rounded-xl border border-slate-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Reporting Period: <strong>Q4 2026</strong></span>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <div key={idx} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm hover:border-sky-300 transition-all">
            <p className="text-xs text-slate-500 font-medium">{m.title}</p>
            <div className="flex items-baseline space-x-2 mt-2">
              <span className="text-2xl font-bold text-slate-900">{m.current}</span>
              <span className="text-xs text-slate-400 line-through">was {m.previous}</span>
            </div>
            <div className="mt-2 flex items-center space-x-1 text-xs font-semibold text-emerald-700">
              {m.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
              <span>{m.improvement}</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2 border-t border-slate-100 pt-2 leading-relaxed">
              {m.description}
            </p>
          </div>
        ))}
      </div>

      {/* Value Stream: Before vs After Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 mb-1">
          Operational Comparison: Traditional OPS Workflow vs. OPS RELAY
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          Measuring the reduction in administrative friction and rework across common tasks.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-semibold uppercase tracking-wider">
                <th className="pb-2">Task / Process</th>
                <th className="pb-2 text-rose-700">Previous Status Quo</th>
                <th className="pb-2 text-emerald-700">With OPS RELAY</th>
                <th className="pb-2">Net Operational Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 font-semibold text-slate-900">
                  New Analyst Onboarding
                  <span className="block text-[11px] text-slate-400 font-normal">Finding project repos, wikis, and sign-offs</span>
                </td>
                <td className="py-3 text-slate-600">
                  <span className="text-rose-700 font-medium">3 to 4 weeks</span> of chasing team links and asking colleagues
                </td>
                <td className="py-3 text-slate-900 font-medium">
                  <span className="text-emerald-700 font-bold">Day 1</span> role pack instantly assigned via Entra ID
                </td>
                <td className="py-3 font-semibold text-slate-700">
                  Saves ~18 days of waiting time
                </td>
              </tr>

              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 font-semibold text-slate-900">
                  Briefing Note / SOW Preparation
                  <span className="block text-[11px] text-slate-400 font-normal">Locating approved 2026 templates</span>
                </td>
                <td className="py-3 text-slate-600">
                  Downloading obsolete 2021 copies saved on Desktop or email
                </td>
                <td className="py-3 text-slate-900 font-medium">
                  Single click to the <span className="text-emerald-700 font-bold">verified authoritative</span> copy
                </td>
                <td className="py-3 font-semibold text-slate-700">
                  Eliminates 85% of formatting rejections
                </td>
              </tr>

              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 font-semibold text-slate-900">
                  Corporate Policy Clarification
                  <span className="block text-[11px] text-slate-400 font-normal">Procurement thresholds, travel claims</span>
                </td>
                <td className="py-3 text-slate-600">
                  Reading 40-page PDF directives or emailing branch helpdesks
                </td>
                <td className="py-3 text-slate-900 font-medium">
                  30-second grounded Q&A with <span className="text-emerald-700 font-bold">exact clause citation</span>
                </td>
                <td className="py-3 font-semibold text-slate-700">
                  Reduces helpdesk tickets by ~60%
                </td>
              </tr>

              <tr className="hover:bg-slate-50 transition-colors">
                <td className="py-3 font-semibold text-slate-900">
                  Outdated Documentation Tracking
                  <span className="block text-[11px] text-slate-400 font-normal">Detecting broken links or stale procedures</span>
                </td>
                <td className="py-3 text-slate-600">
                  Silent document rot; discovered only when an error occurs
                </td>
                <td className="py-3 text-slate-900 font-medium">
                  Direct <span className="text-emerald-700 font-bold">Kaizen feedback loop</span> to accountable branch owner
                </td>
                <td className="py-3 font-semibold text-slate-700">
                  Maintains continuous documentation health
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
