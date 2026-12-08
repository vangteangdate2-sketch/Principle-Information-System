import React, { useState } from 'react';
import { CheckCircle2, PhoneCall, Printer, RotateCcw, Terminal, X } from 'lucide-react';
import { PrototypeState, QueueTicketItem } from '../types';

interface ModalWrapperProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
  wide?: boolean;
}

const ModalWrapper: React.FC<ModalWrapperProps> = ({
  title,
  subtitle,
  onClose,
  children,
  wide = false,
}) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
    role="dialog"
    aria-modal="true"
  >
    <div
      className={`w-full ${
        wide ? 'max-w-2xl' : 'max-w-md'
      } max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl`}
    >
      <div className="sticky top-0 z-10 flex items-start justify-between gap-3 border-b border-slate-100 bg-white px-5 py-4">
        <div>
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </div>
  </div>
);

export const ForgotPasswordModal: React.FC<{
  defaultIdentifier: string;
  onClose: () => void;
}> = ({ defaultIdentifier, onClose }) => {
  const [email, setEmail] = useState(defaultIdentifier);
  const [sent, setSent] = useState(false);

  return (
    <ModalWrapper
      title="Reset Customer Access Password"
      subtitle="FIBERCAM / ACCOUNT RECOVERY"
      onClose={onClose}
    >
      {sent ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Reset instructions queued (Demo Mode)
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-emerald-800">
              In production, a recovery OTP would be sent to <span className="font-mono">{email}</span>.
              In this preview, you can sign in directly with &quot;Continue with customer demo&quot;.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[44px] rounded-xl bg-[#165CE6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#124CC2]"
          >
            Back to Sign In
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="space-y-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              Customer Email or Linked Phone Number
            </label>
            <input
              type="text"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#165CE6] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-xl bg-[#165CE6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#124CC2]"
            >
              Send Recovery Link
            </button>
          </div>
        </form>
      )}
    </ModalWrapper>
  );
};

export const CallTechnicianModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <ModalWrapper
    title="FiberCam Field Dispatch Call"
    subtitle="Simulated Voice Handover · TECH-04"
    onClose={onClose}
  >
    <div className="space-y-4 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#165CE6]">
        <PhoneCall className="h-6 w-6" />
      </div>
      <div>
        <p className="text-base font-bold text-slate-900">Vireak San</p>
        <p className="font-mono text-sm font-semibold text-[#165CE6]">012-890-234</p>
        <p className="mt-1 text-xs text-slate-500">
          Assigned to Street 289 junction box (Box JB-289-A) · ETA ~14:20
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-left text-xs text-slate-600">
        <span className="font-semibold text-slate-800">Prototype Demo Note:</span> Direct tel links
        are simulated inside the browser preview so presenters stay inside the active walkthrough.
      </div>
      <button
        type="button"
        onClick={onClose}
        className="w-full min-h-[44px] rounded-xl bg-[#165CE6] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#124CC2]"
      >
        End Simulated Call
      </button>
    </div>
  </ModalWrapper>
);

export const QueueLogModal: React.FC<{
  item: QueueTicketItem;
  onClose: () => void;
}> = ({ item, onClose }) => (
  <ModalWrapper
    title={`${item.title} · Diagnostic Trace`}
    subtitle={`${item.location} — ${item.summary}`}
    onClose={onClose}
  >
    <div className="space-y-4">
      <div className="rounded-xl bg-[#111827] p-3.5 font-mono text-xs leading-relaxed text-emerald-300">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <Terminal className="h-3.5 w-3.5" />
          Customer AP / ONT Telemetry Log
        </div>
        {item.logSnippet.map((line, i) => (
          <div key={i} className="py-0.5">
            {line}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onClose}
        className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
      >
        Close Log
      </button>
    </div>
  </ModalWrapper>
);

export const ProfileModal: React.FC<{
  onOpenFaq: () => void;
  onSignOut: () => void;
  onResetDemo: () => void;
  onClose: () => void;
}> = ({ onOpenFaq, onSignOut, onResetDemo, onClose }) => (
  <ModalWrapper
    title="Customer Account Profile"
    subtitle="FIBERCAM PORTAL · Consumer Fiber & Wi-Fi Plan"
    onClose={onClose}
  >
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm">
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Customer Name
            </p>
            <p className="font-semibold text-slate-900">Sophea Chan</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Customer ID
            </p>
            <p className="font-mono font-semibold text-slate-900">C-104</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Service Address
            </p>
            <p className="font-medium text-slate-800">Bldg B, Unit 204</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              GPON Node
            </p>
            <p className="font-mono font-medium text-slate-800">#B2-GPON-09</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => {
            onOpenFaq();
            onClose();
          }}
          className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          Open FAQ &amp; Help Guide
        </button>
        <button
          type="button"
          onClick={() => {
            onResetDemo();
            onClose();
          }}
          className="flex min-h-[44px] w-full items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-slate-50"
        >
          <RotateCcw className="h-4 w-4 text-slate-500" />
          Reset All Prototype Demo Data
        </button>
        <button
          type="button"
          onClick={() => {
            onSignOut();
            onClose();
          }}
          className="min-h-[44px] w-full rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-left text-sm font-semibold text-rose-700 hover:bg-rose-100"
        >
          Sign Out to Login Screen
        </button>
      </div>
    </div>
  </ModalWrapper>
);

export const ProjectReportModal: React.FC<{
  state: PrototypeState;
  onClose: () => void;
}> = ({ state, onClose }) => {
  const totalRuns = 48 + state.homeSpeedTestCount + state.diagPingRetries;
  const openQueue = state.ticketStage === 'resolved' ? 1 : 2;

  return (
    <ModalWrapper
      title="FiberCam Service Operations Report"
      subtitle="FiberCam Consumer Wi-Fi & Fiber Support · FIBERCAM-OPS-V2.4"
      onClose={onClose}
      wide
    >
      <div className="space-y-4 text-sm text-slate-700">
        <div className="rounded-xl border border-blue-200 bg-[#EEF4FF] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#165CE6]">
                Service Summary Metadata
              </p>
              <p className="mt-0.5 text-base font-bold text-slate-900">
                Prepared by: Sophea Chan (2024-CS-094)
              </p>
              <p className="text-xs text-slate-600">
                Operations Lead: H. Lim · FiberCam Broadband Support
              </p>
            </div>
            <span className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">
              4/4 Checks Ready
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 p-3">
            <p className="text-[11px] font-semibold text-slate-500">Total Runs</p>
            <p className="mt-1 font-sans text-lg font-bold tabular-nums text-slate-900">
              {totalRuns}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <p className="text-[11px] font-semibold text-slate-500">Accuracy</p>
            <p className="mt-1 font-sans text-lg font-bold tabular-nums text-emerald-700">
              93.7%
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <p className="text-[11px] font-semibold text-slate-500">Avg Dispatch</p>
            <p className="mt-1 font-sans text-lg font-bold tabular-nums text-slate-900">
              18 mins
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-3">
            <p className="text-[11px] font-semibold text-slate-500">Open Queue</p>
            <p className="mt-1 font-sans text-lg font-bold tabular-nums text-slate-900">
              {openQueue} tickets
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Live Ticket #T-502 Snapshot
          </p>
          <div className="mt-2 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
            <div>
              <span className="text-slate-500">Customer:</span>{' '}
              <span className="font-semibold text-slate-900">{state.ticketForm.customerName}</span>
            </div>
            <div>
              <span className="text-slate-500">Location:</span>{' '}
              <span className="font-semibold text-slate-900">{state.ticketForm.location}</span>
            </div>
            <div>
              <span className="text-slate-500">Fault:</span>{' '}
              <span className="font-semibold text-rose-700">{state.ticketForm.faultType}</span>
            </div>
            <div>
              <span className="text-slate-500">Pipeline Stage:</span>{' '}
              <span className="font-semibold uppercase text-[#165CE6]">{state.ticketStage}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#165CE6] px-4 py-2 text-sm font-semibold text-white hover:bg-[#124CC2]"
          >
            <Printer className="h-4 w-4" />
            Print / Save PDF Summary
          </button>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Done
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
};
