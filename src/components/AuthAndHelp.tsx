import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  HelpCircle,
  Lock,
  Mail,
  Wrench,
} from 'lucide-react';
import { ScreenId } from '../types';

interface LoginScreenProps {
  defaultIdentifier: string;
  onSignIn: (identifier: string) => void;
  onDemoBypass: () => void;
  onOpenForgot: () => void;
  onNavigate: (screen: ScreenId) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  defaultIdentifier,
  onSignIn,
  onDemoBypass,
  onOpenForgot,
  onNavigate,
}) => {
  const [identifier, setIdentifier] = useState(defaultIdentifier);
  const [password, setPassword] = useState('CampusDemo2026');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSignIn(identifier.trim() || defaultIdentifier);
  };

  return (
    <div className="mx-auto max-w-lg space-y-5 py-2 sm:py-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
          FIBERCAM / CUSTOMER ACCESS
        </p>
        <h1 className="mt-2 font-sans text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          Welcome back
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Sign in to access smart internet support, check your connection and manage repair
          requests.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7">
        <h2 className="font-sans text-base font-bold text-slate-900">Sign in to your account</h2>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label htmlFor="login-id" className="block text-xs font-semibold text-slate-700">
              Email or phone number
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-id"
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="e.g. sophea.chan@campustech.edu.kh or 012 345 678"
                className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] pl-10 pr-3.5 text-sm text-slate-900 focus:border-[#165CE6] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="login-password" className="block text-xs font-semibold text-slate-700">
                Password
              </label>
              <button
                type="button"
                onClick={onOpenForgot}
                className="text-xs font-semibold text-[#165CE6] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative mt-1.5">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#F8FAFC] pl-10 pr-16 text-sm text-slate-900 focus:border-[#165CE6] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-200/60 hover:text-slate-800"
              >
                {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{showPassword ? 'Hide' : 'Show'}</span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#165CE6] px-4 py-2.5 text-sm font-bold text-white shadow-xs hover:bg-[#124CC2] whitespace-nowrap"
          >
            <span>Sign in</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-3 text-center text-xs text-slate-500">
          Use the email or phone number linked to your internet service account.
        </p>

        <div className="mt-5 border-t border-slate-100 pt-4 space-y-2.5">
          <button
            type="button"
            onClick={onDemoBypass}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#165CE6]/30 bg-[#EEF4FF] px-4 py-2 text-sm font-bold text-[#165CE6] hover:bg-blue-100/70 whitespace-nowrap"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Continue with student demo</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('faq')}
            className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          >
            <HelpCircle className="h-3.5 w-3.5 text-[#165CE6]" />
            <span>Need help signing in? Open FAQ &amp; guide</span>
          </button>
        </div>
      </div>
    </div>
  );
};

interface FaqItem {
  q: string;
  a: string;
}

interface FaqSection {
  num: string;
  title: string;
  items: FaqItem[];
}

const FAQ_SECTIONS: FaqSection[] = [
  {
    num: '01',
    title: 'Account & access',
    items: [
      {
        q: 'How do I sign in?',
        a: 'Enter your registered campus email or phone number and password on the Customer Access screen. For this class prototype, choose "Continue with student demo" on the login screen to enter directly as Sophea Chan (ID: C-104).',
      },
      {
        q: 'What if I forget my password?',
        a: 'Tap "Forgot password?" on the sign-in card to trigger campus email or SMS OTP recovery. For demonstration purposes, the student demo option remains active without external SMS verification.',
      },
    ],
  },
  {
    num: '02',
    title: 'Connection & router',
    items: [
      {
        q: 'What does a blinking red LOS light mean?',
        a: 'LOS (Loss of Signal) blinking red indicates that your ONT router is not receiving sufficient optical light power (below -27.0 dBm), usually caused by a bent yellow patch cord or an outside fiber cut.',
      },
      {
        q: 'How do I restart my router safely?',
        a: 'Open Troubleshoot -> Step 2, unplug the power adapter for 30 seconds using the built-in power_cycle_timer.js countdown, then plug it back in and wait up to 2 minutes for the PON light to turn solid green.',
      },
      {
        q: 'My connection is still not working. What next?',
        a: 'Run Step 3 (Diagnostic Bot & Line Test). If the automated OTDR threshold rule flags critical attenuation (e.g. -29.4 dBm at 410m–430m), generate pre-filled Ticket #T-502 for campus fiber splicing.',
      },
    ],
  },
  {
    num: '03',
    title: 'Repairs & tickets',
    items: [
      {
        q: 'How do I request a technician?',
        a: 'From Step 3, tap "Generate Pre-Filled Ticket #T-502" to review your dorm address, auto-attached optical fault reading, and preferred campus repair window, then submit to the dispatch queue.',
      },
      {
        q: 'Where can I see my repair request?',
        a: 'Open Ticket -> Step 5 (Ticket Details & Handover) to track live pipeline progress from Reported to Resolved, view assigned technician Vireak San, copy your temporary 4G voucher, and check the Street 289 fault map.',
      },
    ],
  },
];

export const FaqGuideScreen: React.FC<{ onNavigate: (screen: ScreenId) => void }> = ({
  onNavigate,
}) => {
  const [openKey, setOpenKey] = useState<string | null>('02-0');

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#165CE6]">
          FIBERCAM / HELP CENTRE
        </p>
        <h1 className="mt-1.5 font-sans text-2xl font-extrabold tracking-tight text-slate-900">
          How can we help?
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Quick answers for signing in, checking ONT LED faults, and tracking campus repair
          tickets.
        </p>
      </div>

      <div className="space-y-4">
        {FAQ_SECTIONS.map((section) => (
          <section
            key={section.num}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <span className="rounded-md bg-[#EEF4FF] px-2 py-0.5 font-mono text-xs font-bold text-[#165CE6]">
                {section.num}
              </span>
              <h2 className="font-sans text-base font-bold text-slate-900">{section.title}</h2>
            </div>

            <div className="divide-y divide-slate-100">
              {section.items.map((item, idx) => {
                const key = `${section.num}-${idx}`;
                const isOpen = openKey === key;
                return (
                  <div key={key} className="py-3 first:pt-3 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenKey(isOpen ? null : key)}
                      className="flex w-full items-center justify-between gap-3 text-left min-h-[40px]"
                    >
                      <span className="text-sm font-semibold text-slate-900">{item.q}</span>
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4 shrink-0 text-slate-400" />
                      ) : (
                        <ChevronDown className="h-4 w-4 shrink-0 text-slate-400" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="rounded-2xl border border-blue-200 bg-[#EEF4FF] p-5 sm:p-6">
        <h3 className="font-sans text-base font-bold text-slate-900">Still need help?</h3>
        <p className="mt-1 text-xs text-slate-600 sm:text-sm">
          Jump straight into the guided physical ONT check or return to customer sign-in.
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('troubleshoot-2')}
            className="flex min-h-[44px] items-center gap-2 rounded-xl bg-[#165CE6] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#124CC2] whitespace-nowrap"
          >
            <Wrench className="h-4 w-4" />
            <span>Open router troubleshooting</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
          >
            <span>Back to customer login</span>
          </button>
        </div>
      </div>
    </div>
  );
};
