import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  CheckCircle2,
  FastForward,
  Info,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Send,
  Ticket,
  Timer,
} from 'lucide-react';
import { DiagnosticChatMessage, ScreenId } from '../types';

interface TroubleshootStep2Props {
  ledChecks: {
    fiberFit: boolean;
    cableBend: boolean;
    powerCycle: boolean;
  };
  onToggleCheck: (key: 'fiberFit' | 'cableBend' | 'powerCycle') => void;
  onCompletePowerCycle: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const TroubleshootStep2Screen: React.FC<TroubleshootStep2Props> = ({
  ledChecks,
  onToggleCheck,
  onCompletePowerCycle,
  onNavigate,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      onCompletePowerCycle();
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          onCompletePowerCycle();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, secondsLeft, onCompletePowerCycle]);

  const verifiedCount = [ledChecks.fiberFit, ledChecks.cableBend, ledChecks.powerCycle].filter(
    Boolean
  ).length;

  const formattedTime = `00:${String(secondsLeft).padStart(2, '0')}`;

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
          TROUBLESHOOTING PROTOCOL
        </p>
        <h1 className="mt-1 font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          Step 2: Router LED &amp; Cable Guide (Self-Check)
        </h1>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
          Inspect physical optical ports on your home or office ONT unit before escalating to line
          diagnostics.
        </p>
      </section>

      {/* Router Front Panel LED Status */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <h2 className="font-sans text-base font-bold text-slate-900">
            Router Front Panel LED Status
          </h2>
          <span className="rounded-md bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-slate-600">
            Model: HG8245H5
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-slate-900">POWER</span>
              <span className="h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />
            </div>
            <p className="mt-1.5 text-xs font-semibold text-emerald-800">Solid Green</p>
            <p className="text-[11px] text-emerald-700">Normal Power</p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-slate-900">PON</span>
              <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-500" />
            </div>
            <p className="mt-1.5 text-xs font-semibold text-amber-800">Blinking Green</p>
            <p className="text-[11px] text-amber-700">Negotiating</p>
          </div>

          <div className="rounded-xl border border-rose-300 bg-rose-50 p-3.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-rose-900">LOS</span>
              <span className="h-3 w-3 animate-ping rounded-full bg-rose-600" />
            </div>
            <p className="mt-1.5 text-xs font-bold text-rose-700">Blinking RED</p>
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-600">FAULT</p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-[#FEF2F2] p-3.5 text-xs text-rose-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
          <p>
            <span className="font-bold">Red LOS Alert Detected:</span> Optical signal is missing or
            severely attenuated. Complete the three physical checks below before running automated
            line testing.
          </p>
        </div>
      </section>

      {/* 3 Interactive Checklists */}
      <section className="space-y-3">
        {/* Check 1 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="font-sans text-sm font-bold text-slate-900 sm:text-base">
                Check 1: Yellow Fiber Cable Fit
              </h3>
              <p className="text-xs text-slate-600 sm:text-sm">
                Ensure the yellow optical drop cable clicks firmly into the green PON/OPTICAL port.
              </p>
            </div>
            <label className="flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100">
              <input
                type="checkbox"
                checked={ledChecks.fiberFit}
                onChange={() => onToggleCheck('fiberFit')}
                className="h-4 w-4 accent-[#165CE6]"
              />
              <span>Done</span>
            </label>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-blue-100 bg-[#EEF4FF] px-3.5 py-2.5 text-xs text-slate-700">
            <Info className="h-4 w-4 shrink-0 text-[#165CE6]" />
            <span>SC/APC green connector latch must face toward rear slot.</span>
          </div>
        </div>

        {/* Check 2 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="font-sans text-sm font-bold text-slate-900 sm:text-base">
                Check 2: Check Cable Bend
              </h3>
              <p className="text-xs text-slate-600 sm:text-sm">
                Inspect behind your desk or router shelf for tight kinks, chair leg pinches, or
                door crushes.
              </p>
            </div>
            <label className="flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100">
              <input
                type="checkbox"
                checked={ledChecks.cableBend}
                onChange={() => onToggleCheck('cableBend')}
                className="h-4 w-4 accent-[#165CE6]"
              />
              <span>Done</span>
            </label>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-xl border border-blue-100 bg-[#EEF4FF] px-3.5 py-2.5 text-xs text-slate-700">
            <Info className="h-4 w-4 shrink-0 text-[#165CE6]" />
            <span>Minimum bend radius: ~30mm (approx size of bottle cap).</span>
          </div>
        </div>

        {/* Check 3 + Power Cycle Timer */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="font-sans text-sm font-bold text-slate-900 sm:text-base">
                Check 3: 30-Second Power Cycle
              </h3>
              <p className="text-xs text-slate-600 sm:text-sm">
                Unplug ONT power brick for 30 seconds to clear transient OLT registration faults.
              </p>
            </div>
            <label className="flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 text-xs font-bold text-slate-700 hover:bg-slate-100">
              <input
                type="checkbox"
                checked={ledChecks.powerCycle}
                onChange={() => onToggleCheck('powerCycle')}
                className="h-4 w-4 accent-[#165CE6]"
              />
              <span>Done</span>
            </label>
          </div>

          <div className="mt-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[11px] font-bold text-[#165CE6]">
                  Customer Utility: power_cycle_timer.js
                </p>
                <div className="mt-1 flex items-center gap-2">
                  <Timer className="h-4 w-4 text-slate-500" />
                  <span className="font-mono text-2xl font-extrabold tabular-nums text-slate-900">
                    {formattedTime}
                  </span>
                  {secondsLeft === 0 && (
                    <span className="text-xs font-bold text-emerald-700">Cycle Complete</span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(30);
                    setTimerRunning((prev) => !prev);
                  }}
                  className="flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#165CE6] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#124CC2] whitespace-nowrap"
                >
                  {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>
                    {timerRunning
                      ? 'Pause Timer'
                      : secondsLeft === 0
                        ? 'Restart 30s Timer'
                        : 'Test 30s Timer (Demo script)'}
                  </span>
                </button>

                {secondsLeft > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setSecondsLeft(0);
                      onCompletePowerCycle();
                    }}
                    title="Fast-forward demo timer to completion"
                    className="flex min-h-[40px] items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                  >
                    <FastForward className="h-3.5 w-3.5" />
                    <span>Complete</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(30);
                  }}
                  aria-label="Reset timer"
                  className="flex min-h-[40px] items-center justify-center rounded-xl border border-slate-200 bg-white px-2.5 text-slate-600 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Progress & CTA */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
            <CheckCircle2
              className={`h-4 w-4 ${verifiedCount === 3 ? 'text-emerald-600' : 'text-[#165CE6]'}`}
            />
            <span className="tabular-nums">Checks verified: {verifiedCount}/3 · Physical Triage</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('troubleshoot-3')}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#165CE6] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#124CC2] whitespace-nowrap"
          >
            <span>LED still red? Run Diagnostic Script</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
};

interface TroubleshootStep3Props {
  opticalDbm: number;
  messages: DiagnosticChatMessage[];
  onRetryPingTrace: () => void;
  onSendBotMessage: (text: string) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const TroubleshootStep3Screen: React.FC<TroubleshootStep3Props> = ({
  opticalDbm,
  messages,
  onRetryPingTrace,
  onSendBotMessage,
  onNavigate,
}) => {
  const [draft, setDraft] = useState('');
  const [retrying, setRetrying] = useState(false);

  const handleRetry = () => {
    if (retrying) return;
    setRetrying(true);
    setTimeout(() => {
      onRetryPingTrace();
      setRetrying(false);
    }, 550);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendBotMessage(draft.trim());
    setDraft('');
  };

  return (
    <div className="space-y-5">
      {/* Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
          AUTOMATED OTDR RULE CHECKER (PYTHON BACKEND SIMULATION)
        </p>
        <h1 className="mt-1 font-sans text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
          Step 3: Simple Diagnostic Bot &amp; Line Test
        </h1>
      </section>

      {/* Diagnostic Telemetry Box */}
      <section className="rounded-2xl border border-rose-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rose-100">
          <h2 className="font-sans text-base font-bold text-slate-900">
            Diagnostic Telemetry Box
          </h2>
          <span className="rounded-md bg-rose-100 px-2.5 py-1 font-mono text-xs font-bold text-rose-700">
            STATUS: CRITICAL
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-rose-200 bg-[#FEF2F2] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-rose-700">
              Optical Power (Rx)
            </p>
            <p className="mt-1 font-mono text-lg font-extrabold tabular-nums text-rose-800">
              {retrying ? 'Scanning...' : `${opticalDbm.toFixed(1)} dBm`}
            </p>
            <p className="text-xs text-rose-700">Threshold: -27.0 dBm</p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
              Fault Location
            </p>
            <p className="mt-1 text-sm font-bold text-slate-900">
              410m - 430m outside building
            </p>
            <p className="text-xs text-slate-600">(Near Street 289)</p>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 rounded-xl bg-[#111827] p-3.5 font-mono text-xs text-slate-200 sm:grid-cols-3">
          <div className="sm:col-span-3 text-rose-300 font-semibold">
            Rule Evaluation: flag_otdr_dispatch() == True
          </div>
          <div>
            <span className="text-slate-400">ONT Serial:</span> FBC-KH-2024-88A
          </div>
          <div className="sm:col-span-2">
            <span className="text-slate-400">OLT Uplink:</span> PON Port 04 / OLT-TK01
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleRetry}
            disabled={retrying}
            className="flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${retrying ? 'animate-spin' : ''}`} />
            <span>Retry Line Ping Trace</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('ticket-4')}
            className="flex min-h-[42px] items-center gap-2 rounded-xl bg-[#165CE6] px-4 py-2 text-xs font-bold text-white hover:bg-[#124CC2] whitespace-nowrap"
          >
            <Ticket className="h-3.5 w-3.5" />
            <span>Generate Pre-Filled Ticket #T-502</span>
          </button>
        </div>
      </section>

      {/* Simple Chat Dialogue Session (Live Regex Parser) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-[#165CE6]" />
            <h2 className="font-sans text-base font-bold text-slate-900">
              Simple Chat Dialogue Session
            </h2>
          </div>
          <span className="rounded-md bg-[#EEF4FF] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#165CE6]">
            Live Regex parser
          </span>
        </div>

        <div className="mt-4 space-y-3 max-h-72 overflow-y-auto pr-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                  msg.sender === 'user'
                    ? 'bg-[#165CE6] text-white'
                    : 'border border-slate-200 bg-[#F8FAFC] text-slate-800'
                }`}
              >
                <div className="mb-1 flex items-center justify-between gap-3 text-[10px] font-bold uppercase tracking-wider opacity-75">
                  <span>{msg.sender === 'user' ? 'Sophea Chan' : 'FiberCam Bot'}</span>
                  <span className="font-mono">{msg.timestamp}</span>
                </div>
                <p>{msg.text}</p>
                {msg.matchedRule && (
                  <p className="mt-2 rounded-md bg-slate-900/5 px-2 py-1 font-mono text-[10px] text-[#165CE6]">
                    {msg.matchedRule}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick regex test triggers */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-slate-500 mr-1">Test regex trigger:</span>
          {['LOS', 'red light', 'slow speed', 'confirm'].map((keyword) => (
            <button
              key={keyword}
              type="button"
              onClick={() => onSendBotMessage(keyword)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 hover:border-[#165CE6]/40 hover:bg-[#EEF4FF] hover:text-[#165CE6]"
            >
              &quot;{keyword}&quot;
            </button>
          ))}
        </div>

        <form onSubmit={handleSend} className="mt-3 flex gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder='Try typing "LOS", "red light", or "confirm"...'
            className="flex-1 min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-slate-900 focus:border-[#165CE6] focus:bg-white focus:outline-none"
          />
          <button
            type="submit"
            className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#165CE6] px-4 text-xs font-bold text-white hover:bg-[#124CC2] whitespace-nowrap"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Parse</span>
          </button>
        </form>

        <div className="mt-4 rounded-xl border border-blue-100 bg-[#EEF4FF] p-3.5 text-xs text-slate-700">
          <span className="font-bold text-[#165CE6]">Triage Note:</span> Uses instant regex keyword
          triggers (<span className="font-mono">LOS</span>,{' '}
          <span className="font-mono">red light</span>,{' '}
          <span className="font-mono">slow speed</span>) paired with the automated OTDR optical
          threshold rule to route customer issues cleanly.
        </div>
      </section>
    </div>
  );
};
