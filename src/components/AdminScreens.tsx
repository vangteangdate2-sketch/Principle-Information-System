import React, { useState } from 'react';
import {
  CheckCircle2,
  ClipboardList,
  Download,
  FileText,
  Info,
  Play,
  Terminal,
  Truck,
  Wrench,
} from 'lucide-react';
import { INITIAL_CONSOLE_STREAM, OTHER_QUEUE_ITEMS } from '../data/prototypeData';
import { PrototypeState, QueueTicketItem, TicketPipelineStage } from '../types';
import { PhnomPenhIncidentMap } from './SvgVisuals';

interface AdminStep6Props {
  state: PrototypeState;
  onToggleShift: () => void;
  onUpdateTicketStage: (stage: TicketPipelineStage) => void;
  onToggleVanItem: (key: 'fusionCleaver' | 'singleModeRoll') => void;
  onInspectLog: (item: QueueTicketItem) => void;
}

export const AdminStep6Screen: React.FC<AdminStep6Props> = ({
  state,
  onToggleShift,
  onUpdateTicketStage,
  onToggleVanItem,
  onInspectLog,
}) => {
  const [filter, setFilter] = useState<'all' | 'urgent' | 'pending'>('all');

  const isResolved = state.ticketStage === 'resolved';
  const urgentCount = isResolved ? 0 : 1;
  const pendingCount = (isResolved ? 0 : 1) + OTHER_QUEUE_ITEMS.filter((i) => i.status !== 'resolved').length;

  const showPrimaryTicket =
    filter === 'all' ||
    (filter === 'urgent' && !isResolved) ||
    (filter === 'pending' && !isResolved);

  const visibleOtherItems = OTHER_QUEUE_ITEMS.filter((item) => {
    if (filter === 'urgent') return false;
    if (filter === 'pending') return item.status !== 'resolved';
    return true;
  });

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
          DISPATCH OPERATIONS • VIEW 06
        </p>
        <h1 className="mt-1 font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          Step 6: Technician Mobile Queue (Staff View)
        </h1>

        <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-blue-100 bg-[#EEF4FF] p-3.5 text-xs text-slate-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#165CE6]" />
          <p>
            <span className="font-bold">Live Dispatch Sync:</span> Actions taken here (Accept,
            In-Progress, Resolved) immediately sync back to the Customer Handover screen (Step 5)
            and Service KPIs (Step 7).
          </p>
        </div>
      </section>

      {/* Technician Shift Status Bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#165CE6]">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Tech ID: T-882 (K. Sovann)</p>
              <p className="text-xs text-slate-600">
                Status:{' '}
                <span
                  className={`font-bold ${
                    state.techOnDuty ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {state.techOnDuty ? 'On Duty' : 'Off Duty'}
                </span>{' '}
                (Vehicle Unit 04)
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleShift}
            className="min-h-[40px] rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-bold text-slate-800 hover:bg-slate-100 whitespace-nowrap"
          >
            Toggle Shift
          </button>
        </div>

        {/* Queue Filter Tabs */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3.5">
          {[
            { id: 'all' as const, label: `All (${1 + OTHER_QUEUE_ITEMS.length})` },
            { id: 'urgent' as const, label: `Urgent (${urgentCount})` },
            { id: 'pending' as const, label: `Pending (${pendingCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                filter === tab.id
                  ? 'bg-[#165CE6] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Ticket #T-502 */}
      {showPrimaryTicket && (
        <section
          className={`rounded-2xl border bg-white p-5 sm:p-6 space-y-4 ${
            isResolved ? 'border-emerald-200' : 'border-rose-200'
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p
                className={`font-mono text-xs font-extrabold uppercase tracking-wider ${
                  isResolved ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {isResolved ? 'TICKET #T-502 • RESOLVED' : 'TICKET #T-502 • URGENT'}
              </p>
              <h2 className="mt-1 font-sans text-lg font-extrabold text-slate-900">
                {state.ticketForm.customerName}
              </h2>
              <p className="text-xs text-slate-600">
                {state.ticketForm.location} · 1.4 km from B3 shop
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {state.ticketForm.urgentPriority && (
                <span className="rounded-md bg-amber-100 px-2 py-1 text-[11px] font-bold text-amber-800">
                  Priority
                </span>
              )}
              <span
                className={`rounded-md px-2 py-1 text-[11px] font-bold ${
                  isResolved ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'
                }`}
              >
                {isResolved ? '✓ Resolved' : 'LOS Red'}
              </span>
            </div>
          </div>

          <PhnomPenhIncidentMap variant="dispatch" />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
              <p className="font-bold uppercase tracking-wider text-slate-500">Reported Fault</p>
              <p className="mt-1 font-semibold text-slate-900">{state.ticketForm.faultType}</p>
              {state.ticketForm.notes && (
                <p className="mt-1 text-slate-600">Note: &quot;{state.ticketForm.notes}&quot;</p>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
              <p className="font-bold uppercase tracking-wider text-slate-500">
                Required Tools &amp; Consumables
              </p>
              <ul className="mt-1.5 flex flex-wrap gap-1.5">
                {['OTDR meter', 'Fujikura fusion splicer', '2m drop cable'].map((tool) => (
                  <li
                    key={tool}
                    className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-medium text-slate-700"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Dispatch Action Buttons */}
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => onUpdateTicketStage('dispatched')}
              className={`flex min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                state.ticketStage === 'dispatched'
                  ? 'bg-[#165CE6] text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Play className="h-3.5 w-3.5" />
              <span>Accept &amp; Start Route</span>
            </button>

            <button
              type="button"
              onClick={() => onUpdateTicketStage('in_progress')}
              className={`flex min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                state.ticketStage === 'in_progress'
                  ? 'bg-amber-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Wrench className="h-3.5 w-3.5" />
              <span>Mark In-Progress</span>
            </button>

            <button
              type="button"
              onClick={() => onUpdateTicketStage('resolved')}
              className={`flex min-h-[42px] items-center gap-1.5 rounded-xl px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                state.ticketStage === 'resolved'
                  ? 'bg-emerald-600 text-white'
                  : 'border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Mark Resolved</span>
            </button>
          </div>
        </section>
      )}

      {/* Other Queue Items */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
        <h2 className="font-sans text-base font-bold text-slate-900">Other Queue Items</h2>

        {visibleOtherItems.length === 0 ? (
          <p className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-xs text-slate-500">
            No additional tickets match the active filter.
          </p>
        ) : (
          <div className="space-y-2.5">
            {visibleOtherItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-900">{item.title}</span>
                    <span
                      className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                        item.status === 'resolved'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-blue-100 text-[#165CE6]'
                      }`}
                    >
                      {item.status === 'resolved' ? '✓ Resolved' : 'In Queue'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">
                    {item.location} — {item.summary}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onInspectLog(item)}
                  className="min-h-[38px] rounded-lg border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                >
                  View Log
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Van Trunk Inventory Check */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <h2 className="font-sans text-sm font-extrabold uppercase tracking-wider text-slate-800">
          Van Trunk Inventory Check (Unit 04)
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-xs font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={state.vanInventory.fusionCleaver}
              onChange={() => onToggleVanItem('fusionCleaver')}
              className="h-4 w-4 accent-[#165CE6]"
            />
            <span>Fusion Cleaver</span>
          </label>

          <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-xs font-semibold text-slate-800">
            <input
              type="checkbox"
              checked={state.vanInventory.singleModeRoll}
              onChange={() => onToggleVanItem('singleModeRoll')}
              className="h-4 w-4 accent-[#165CE6]"
            />
            <span>Single-mode 50m Roll</span>
          </label>
        </div>
      </section>
    </div>
  );
};

interface AdminStep7Props {
  state: PrototypeState;
  onToggleChecklist: (key: keyof PrototypeState['submissionChecklist']) => void;
  onOpenReportModal: () => void;
}

export const AdminStep7Screen: React.FC<AdminStep7Props> = ({
  state,
  onToggleChecklist,
  onOpenReportModal,
}) => {
  const totalRuns = 48 + state.homeSpeedTestCount + state.diagPingRetries;
  const openQueueCount = state.ticketStage === 'resolved' ? 1 : 2;
  const checklistValues = Object.values(state.submissionChecklist);
  const completedChecks = checklistValues.filter(Boolean).length;

  const consoleLines = [...INITIAL_CONSOLE_STREAM, ...state.extraTelemetryLogs];

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
          FIBERCAM-OPS-V2.4
        </p>
        <h1 className="mt-1 font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          Step 7: Service Analytics &amp; Operations Summary
        </h1>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
          Consolidated fault detection accuracy, live queue state, and consumer support SLA summary.
        </p>
      </section>

      {/* 4 KPI Cards */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Total Runs</p>
          <p className="mt-1 font-sans text-2xl font-extrabold tabular-nums text-slate-900">
            {totalRuns}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">OTDR + Ping checks</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Accuracy</p>
          <p className="mt-1 font-sans text-2xl font-extrabold tabular-nums text-emerald-700">
            93.7%
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">Rule match rate</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Avg Dispatch</p>
          <p className="mt-1 font-sans text-2xl font-extrabold tabular-nums text-slate-900">
            18 mins
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">Toul Kork benchmark</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-semibold text-slate-500">Queue State</p>
          <p className="mt-1 font-sans text-2xl font-extrabold tabular-nums text-[#165CE6]">
            {openQueueCount} {openQueueCount === 1 ? 'ticket' : 'tickets'}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {state.ticketStage === 'resolved' ? '#T-502 Resolved' : '#T-502 Active'}
          </p>
        </div>
      </section>

      {/* Fault Breakdown in Demo */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-base font-bold text-slate-900">Fault Breakdown in Demo</h2>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-700">
            N = 48
          </span>
        </div>

        <div className="space-y-3.5 text-xs sm:text-sm">
          <div>
            <div className="flex justify-between font-semibold text-slate-800">
              <span>Fiber Cut (LOS Red)</span>
              <span className="font-mono tabular-nums text-rose-700">45% (22 cases)</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-rose-500" style={{ width: '45%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-semibold text-slate-800">
              <span>Dirty Connector / High Loss</span>
              <span className="font-mono tabular-nums text-amber-700">30% (14 cases)</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-amber-500" style={{ width: '30%' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between font-semibold text-slate-800">
              <span>Router Power Cycle issue</span>
              <span className="font-mono tabular-nums text-[#165CE6]">25% (12 cases)</span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-[#165CE6]" style={{ width: '25%' }} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-blue-100 bg-[#EEF4FF] p-3.5 text-xs text-slate-700">
          <span className="font-bold text-[#165CE6]">Operations Insight:</span> Guided customer
          self-checks resolved 25% of power-cycle outages without technician dispatch, reducing
          field support ticket volume significantly.
        </div>
      </section>

      {/* Live Telemetry Simulation Stream */}
      <section className="rounded-2xl bg-[#111827] p-5 text-slate-100">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span>Live Telemetry Simulation Stream</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            active
          </span>
        </div>

        <div className="mt-3 max-h-48 overflow-y-auto space-y-1 font-mono text-xs leading-relaxed text-emerald-300">
          {consoleLines.map((line, idx) => (
            <div key={idx} className="break-all">
              {line}
            </div>
          ))}
        </div>
      </section>

      {/* Service Verification Checklist + Report Download */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-4 w-4 text-[#165CE6]" />
            <h2 className="font-sans text-base font-bold text-slate-900">
              Service Readiness Checklist
            </h2>
          </div>
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800">
            {completedChecks}/4 Complete
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {(
            [
              { key: 'authFlow', label: 'Customer Auth & FAQ Help Flow' },
              { key: 'ledGuide', label: 'Router LED Check & 30s Timer' },
              { key: 'otdrBot', label: 'OTDR Threshold & Regex Triage Bot' },
              { key: 'dispatchQueue', label: 'Ticket Booking & Staff Sync Queue' },
            ] as const
          ).map((item) => (
            <label
              key={item.key}
              className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-xs font-semibold text-slate-800"
            >
              <input
                type="checkbox"
                checked={state.submissionChecklist[item.key]}
                onChange={() => onToggleChecklist(item.key)}
                className="h-4 w-4 accent-[#165CE6]"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="text-xs text-slate-600">
            <p className="font-bold text-slate-900">Prepared by: Sophea Chan (2024-CS-094)</p>
            <p>Operations Lead: H. Lim · FiberCam Support</p>
          </div>

          <button
            type="button"
            onClick={onOpenReportModal}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#165CE6] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#124CC2] whitespace-nowrap"
          >
            <Download className="h-4 w-4" />
            <FileText className="h-4 w-4 hidden sm:inline" />
            <span>Download Service Report (.PDF)</span>
          </button>
        </div>
      </section>
    </div>
  );
};
