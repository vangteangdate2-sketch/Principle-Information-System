import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Play,
  Stethoscope,
  Terminal,
  Wrench,
} from 'lucide-react';
import { ScreenId } from '../types';

interface HomeScreenProps {
  pingMs: number;
  rxPowerDbm: number;
  uartLines: string[];
  onRunSpeedTest: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  pingMs,
  rxPowerDbm,
  uartLines,
  onRunSpeedTest,
  onNavigate,
}) => {
  const [testing, setTesting] = useState(false);

  const handleSpeedTest = () => {
    if (testing) return;
    setTesting(true);
    setTimeout(() => {
      onRunSpeedTest();
      setTesting(false);
    }, 650);
  };

  return (
    <div className="space-y-5">
      {/* Customer Account Profile */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
              CUSTOMER ACCOUNT PROFILE
            </p>
            <h1 className="mt-1 font-sans text-xl font-extrabold tracking-tight text-slate-900">
              Consumer Fiber &amp; Wi-Fi Plan
            </h1>
          </div>
          <span className="rounded-lg border border-blue-200 bg-[#EEF4FF] px-2.5 py-1 text-xs font-bold text-[#165CE6]">
            FIBERCAM SUPPORT
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm sm:grid-cols-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Customer
            </p>
            <p className="font-bold text-slate-900">Sophea Chan</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Customer ID
            </p>
            <p className="font-mono font-bold text-slate-900">C-104</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Service Address
            </p>
            <p className="font-bold text-slate-900">Bldg B, Unit 204</p>
          </div>
        </div>
      </section>

      {/* Optical Node Telemetry + Simulated GPON UART Trace */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#165CE6]">
              <Cpu className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-sans text-base font-bold text-slate-900">
                Fiber Optical Node #B2-GPON-09
              </h2>
              <p className="text-xs text-slate-500">Toul Kork Distribution Switch</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span>Connected</span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <p className="text-xs font-semibold text-slate-500">ISP Gateway Ping</p>
            <p className="mt-1 font-sans text-2xl font-extrabold tabular-nums text-slate-900">
              {testing ? '...' : `${pingMs} ms`}
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-700">
              Latency: Stable (&lt;20ms)
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <p className="text-xs font-semibold text-slate-500">Rx Optical Power</p>
            <p className="mt-1 font-sans text-2xl font-extrabold tabular-nums text-slate-900">
              {testing ? '...' : `${rxPowerDbm.toFixed(1)} dBm`}
            </p>
            <p className="mt-1 text-xs font-medium text-emerald-700">Normal Range (-8 to -27)</p>
          </div>
        </div>

        {/* Simulated UART Trace */}
        <div className="mt-4 rounded-xl bg-[#111827] p-4 text-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <Terminal className="h-3.5 w-3.5 text-emerald-400" />
              <span>SIMULATED GPON UART TRACE</span>
            </div>
            <button
              type="button"
              onClick={handleSpeedTest}
              disabled={testing}
              className="flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#165CE6] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#124CC2] disabled:opacity-60 whitespace-nowrap"
            >
              <Play className="h-3 w-3" />
              <span>{testing ? 'Sampling...' : 'Speed-Test'}</span>
            </button>
          </div>
          <div className="mt-2.5 space-y-1 font-mono text-xs leading-relaxed text-emerald-300">
            {uartLines.map((line, idx) => (
              <div key={idx} className="break-all">
                {line}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions (Support Tools) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-base font-bold text-slate-900">
            Quick Actions (Customer Support Tools)
          </h2>
          <Activity className="h-4 w-4 text-[#165CE6]" />
        </div>

        <div className="mt-3.5 space-y-2.5">
          <button
            type="button"
            onClick={() => onNavigate('troubleshoot-2')}
            className="flex w-full min-h-[60px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-[#165CE6]/50 hover:bg-[#EEF4FF]/40"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <Wrench className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">Check Router LED Lights</p>
                <p className="text-xs text-slate-500">
                  Step-by-step physical ONT inspection helper
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('troubleshoot-3')}
            className="flex w-full min-h-[60px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-[#165CE6]/50 hover:bg-[#EEF4FF]/40"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EEF4FF] text-[#165CE6]">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">Automated Line Diagnostic Test</p>
                <p className="text-xs text-slate-500">
                  Simulates loopback ping &amp; optical signal-to-noise check
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('ticket-4')}
            className="flex w-full min-h-[60px] items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3.5 text-left transition-colors hover:border-[#165CE6]/50 hover:bg-[#EEF4FF]/40"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
                <ClipboardCheck className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-900">Submit Repair Ticket to Support</p>
                <p className="text-xs text-slate-500">
                  Pre-fills service address, customer ID, and live debug log
                </p>
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
          </button>
        </div>
      </section>

      {/* Consumer Diagnostics Self-Check */}
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800">
            SYSTEM DIAGNOSTICS CHECKLIST
          </p>
          <span className="rounded-md bg-emerald-100 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800">
            3/3 Passed
          </span>
        </div>
        <ul className="mt-3 space-y-2 text-xs font-medium text-emerald-900 sm:text-sm">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Real-time GPON optical node status &amp; UART debug trace</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Guided ONT self-check with 30s power cycle timer</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            <span>Automated OTDR dispatch rule &amp; synced technician ticket queue</span>
          </li>
        </ul>
      </section>
    </div>
  );
};
