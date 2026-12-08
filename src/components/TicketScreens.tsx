import React, { useState } from 'react';
import {
  ArrowLeft,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Info,
  MapPin,
  PhoneCall,
  Send,
  ShieldCheck,
  Wifi,
} from 'lucide-react';
import { REPAIR_WINDOWS } from '../data/prototypeData';
import { ScreenId, TicketBookingForm, TicketPipelineStage } from '../types';
import { PhnomPenhIncidentMap, TechnicianPortrait } from './SvgVisuals';

interface TicketStep4Props {
  form: TicketBookingForm;
  onUpdateForm: (patch: Partial<TicketBookingForm>) => void;
  onSubmitTicket: () => void;
}

export const TicketStep4Screen: React.FC<TicketStep4Props> = ({
  form,
  onUpdateForm,
  onSubmitTicket,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitTicket();
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
            FiberCam Diagnostic Tool v1.0 · Ticket #T-502
          </p>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-slate-600">
            Milestone 4
          </span>
        </div>
        <h1 className="mt-1.5 font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          Step 4: Service Request &amp; Technician Booking
        </h1>

        <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-blue-100 bg-[#EEF4FF] p-3.5 text-xs text-slate-700">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#165CE6]" />
          <p>
            Student ID, dorm location, and OTDR telemetry (-29.4 dBm / Fault 410m-430m) are
            pre-filled automatically from Step 3 diagnostics.
          </p>
        </div>
      </section>

      {/* Booking Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4"
      >
        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="ticket-student" className="text-xs font-bold text-slate-700">
              Student / User Name *
            </label>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          </div>
          <input
            id="ticket-student"
            type="text"
            required
            value={form.studentName}
            onChange={(e) => onUpdateForm({ studentName: e.target.value })}
            className="mt-1.5 w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-slate-900 focus:border-[#165CE6] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ticket-location" className="block text-xs font-bold text-slate-700">
            Location / Address *
          </label>
          <input
            id="ticket-location"
            type="text"
            required
            value={form.location}
            onChange={(e) => onUpdateForm({ location: e.target.value })}
            className="mt-1.5 w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm font-medium text-slate-900 focus:border-[#165CE6] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ticket-fault" className="block text-xs font-bold text-slate-700">
            Detected Fault Type *
          </label>
          <input
            id="ticket-fault"
            type="text"
            required
            value={form.faultType}
            onChange={(e) => onUpdateForm({ faultType: e.target.value })}
            className="mt-1.5 w-full min-h-[44px] rounded-xl border border-rose-200 bg-rose-50/50 px-3.5 text-sm font-semibold text-rose-900 focus:border-[#165CE6] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <p className="text-xs font-bold text-slate-700">Preferred Repair Window *</p>
          <div className="mt-2 space-y-2">
            {REPAIR_WINDOWS.map((win) => {
              const selected = form.repairWindow === win.id;
              return (
                <label
                  key={win.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition-colors ${
                    selected
                      ? 'border-[#165CE6] bg-[#EEF4FF]/60'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <input
                    type="radio"
                    name="repairWindow"
                    value={win.id}
                    checked={selected}
                    onChange={() => onUpdateForm({ repairWindow: win.id })}
                    className="mt-0.5 h-4 w-4 accent-[#165CE6]"
                  />
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{win.title}</span>
                      {win.recommended && (
                        <span className="rounded-md bg-[#165CE6] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                          Recommended
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500">{win.subtitle}</p>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        <div>
          <label htmlFor="ticket-notes" className="block text-xs font-bold text-slate-700">
            Additional Notes for Tech (Optional)
          </label>
          <textarea
            id="ticket-notes"
            rows={2}
            value={form.notes}
            onChange={(e) => onUpdateForm({ notes: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm text-slate-900 focus:border-[#165CE6] focus:bg-white focus:outline-none"
          />
        </div>

        <label className="flex min-h-[48px] cursor-pointer items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <input
              type="checkbox"
              checked={form.examPriority}
              onChange={(e) => onUpdateForm({ examPriority: e.target.checked })}
              className="h-4 w-4 accent-[#165CE6]"
            />
            <span className="text-xs font-bold text-slate-900 sm:text-sm">
              Mark as Exam Priority Ticket
            </span>
          </div>
          <span className="rounded-md bg-amber-100 px-2 py-0.5 font-mono text-[11px] font-bold text-amber-800">
            +5 triage points
          </span>
        </label>

        <button
          type="submit"
          className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#165CE6] px-4 py-3 text-sm font-bold text-white shadow-xs hover:bg-[#124CC2] whitespace-nowrap"
        >
          <Send className="h-4 w-4" />
          <span>Submit Request to Dispatch Queue</span>
        </button>
      </form>

      {/* Demonstration Note */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-slate-800">
            Student Project Demonstration Note · Assignment: Milestone 4
          </span>
          <span className="font-mono text-[11px] text-slate-500">
            JSON mock: /data/tickets.json
          </span>
        </div>
      </section>
    </div>
  );
};

interface TicketStep5Props {
  ticketStage: TicketPipelineStage;
  form: TicketBookingForm;
  onNavigate: (screen: ScreenId) => void;
  onCallTech: () => void;
  onCopySuccess: () => void;
}

export const TicketStep5Screen: React.FC<TicketStep5Props> = ({
  ticketStage,
  form,
  onNavigate,
  onCallTech,
  onCopySuccess,
}) => {
  const [copied, setCopied] = useState(false);

  const stageProgressMap: Record<TicketPipelineStage, { pct: number; label: string; badge: string }> =
    {
      reported: { pct: 25, label: 'Ticket Logged & Waiting Assignment', badge: '25%' },
      assigned: { pct: 50, label: 'Assigned to Campus Telecom Staff (TECH-04)', badge: '50%' },
      dispatched: { pct: 75, label: 'Technician En Route (Unit 04 · Street 289)', badge: '75%' },
      in_progress: { pct: 85, label: 'Fusion Splicing In Progress at Box JB-289-A', badge: '85%' },
      resolved: { pct: 100, label: 'Optical Link Restored & Verified (-18.6 dBm)', badge: '100%' },
    };

  const progress = stageProgressMap[ticketStage];

  const handleCopyVoucher = async () => {
    const voucher = 'CS101-CAMPUS-4G';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(voucher);
      }
    } catch {
      // Fallback safely in restricted preview contexts
    }
    setCopied(true);
    onCopySuccess();
    setTimeout(() => setCopied(false), 2200);
  };

  const isDone = (step: number) => {
    if (ticketStage === 'resolved') return true;
    if (ticketStage === 'in_progress' || ticketStage === 'dispatched') return step <= 3;
    if (ticketStage === 'assigned') return step <= 2;
    return step === 1;
  };

  return (
    <div className="space-y-5">
      {/* Top Detail Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onNavigate('ticket-4')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#165CE6] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Review Step 4</span>
          </button>
          <span className="text-[11px] font-semibold text-slate-400">
            CS101 Final Project • Detail View
          </span>
        </div>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
          Step 5 of 5 · Final Stage Handover
        </p>
        <h1 className="mt-1 font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          Ticket Status &amp; Staff Handover
        </h1>
      </section>

      {/* Live Status Card + Triage Pipeline Tracker */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-[#EEF4FF] p-3.5">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#165CE6]">
              STATUS LIVE UPDATE • TICKET #T-502
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">{progress.label}</p>
            <p className="mt-0.5 text-xs text-slate-600">
              Window: {form.repairWindow} · {form.location}
            </p>
          </div>
          <span className="rounded-lg bg-[#165CE6] px-2.5 py-1 font-mono text-xs font-bold tabular-nums text-white">
            {progress.badge}
          </span>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>TRIAGE PIPELINE TRACKER</span>
            <span className="font-mono tabular-nums text-[#165CE6]">{progress.pct}% Complete</span>
          </div>

          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full transition-all duration-300 ${
                ticketStage === 'resolved' ? 'bg-emerald-500' : 'bg-[#165CE6]'
              }`}
              style={{ width: `${progress.pct}%` }}
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[
              { step: 1, title: '1. Reported', status: 'Done' },
              {
                step: 2,
                title: '2. Assigned',
                status: ticketStage === 'assigned' ? 'Current' : 'Done',
              },
              {
                step: 3,
                title: '3. Dispatched',
                status:
                  ticketStage === 'dispatched' || ticketStage === 'in_progress'
                    ? 'Active'
                    : ticketStage === 'resolved'
                      ? 'Done'
                      : 'Tech En Route',
              },
              {
                step: 4,
                title: '4. Resolved',
                status: ticketStage === 'resolved' ? 'Done' : 'Pending Test',
              },
            ].map((node) => {
              const active = isDone(node.step);
              return (
                <div
                  key={node.step}
                  className={`rounded-xl border p-2.5 text-xs ${
                    active
                      ? 'border-blue-200 bg-[#EEF4FF]/70 text-slate-900'
                      : 'border-slate-200 bg-slate-50 text-slate-500'
                  }`}
                >
                  <p className="font-bold">{node.title}</p>
                  <p
                    className={`mt-0.5 text-[11px] font-semibold ${
                      ticketStage === 'resolved' && node.step === 4
                        ? 'text-emerald-700'
                        : active
                          ? 'text-[#165CE6]'
                          : 'text-slate-400'
                    }`}
                  >
                    [{node.status}]
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Assigned Staff Details */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="font-sans text-base font-bold text-slate-900">Assigned Staff Details</h2>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-700">
            ID: TECH-04
          </span>
        </div>

        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <TechnicianPortrait className="h-14 w-14 shrink-0" />
            <div className="space-y-1 text-xs sm:text-sm">
              <p className="text-sm font-extrabold text-slate-900">
                Vireak San <span className="font-medium text-slate-500">(Campus Telecom Staff)</span>
              </p>
              <p className="text-slate-600">
                Direct Phone: <span className="font-mono font-bold text-slate-900">012-890-234</span>
              </p>
              <p className="text-slate-600">
                Estimated Arrival: <span className="font-semibold text-slate-900">Today ~14:20</span>
              </p>
              <p className="text-slate-600">
                Assigned Task:{' '}
                <span className="font-medium text-slate-800">
                  Fusion splicing on Street 289 junction box
                </span>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onCallTech}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#165CE6] px-4 py-2 text-xs font-bold text-white hover:bg-[#124CC2] whitespace-nowrap"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Call Technician</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ticket-4')}
            className="flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <CalendarClock className="h-3.5 w-3.5" />
            <span>Cancel / Reschedule Ticket</span>
          </button>
        </div>
      </section>

      {/* Temporary Workaround Provision (Warm Peach Card) */}
      <section className="rounded-2xl border border-[#F3C5AA] bg-[#FDE6D8] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#5C2D16]">
              <Wifi className="h-4 w-4" />
              <span>Temporary Workaround Provision</span>
            </div>
            <p className="text-xs text-[#6E3B20]">
              Active while campus fiber splice is underway for your exam prep:
            </p>
            <p className="pt-1 font-mono text-sm font-extrabold text-[#3E1D0C] sm:text-base">
              TEMPORARY HOTSPOT VOUCHER: CS101-CAMPUS-4G
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyVoucher}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#5C2D16] px-4 py-2 text-xs font-bold text-white hover:bg-[#47210F] whitespace-nowrap"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Key'}</span>
          </button>
        </div>
      </section>

      {/* Incident Map Position */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-rose-600" />
            <h2 className="font-sans text-sm font-extrabold uppercase tracking-wider text-slate-900">
              INCIDENT MAP POSITION
            </h2>
          </div>
          <span className="rounded-md bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-700">
            Box JB-289-A
          </span>
        </div>

        <PhnomPenhIncidentMap variant="handover" />
      </section>

      {/* Developer Note + Footer Actions */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-xs text-slate-600">
          <span className="font-bold text-slate-800">Developer Note (CS101 Final Report):</span>{' '}
          Ticket status here synchronizes directly with Technician Mobile Queue (Step 6) and Grading
          Summary KPIs (Step 7).
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('ticket-4')}
            className="flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Review Step 4</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('admin-6')}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 whitespace-nowrap"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Finish Project Demo (Tech View)</span>
          </button>
        </div>
      </section>
    </div>
  );
};
