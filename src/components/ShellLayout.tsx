import React from 'react';
import {
  Activity,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  HelpCircle,
  Home,
  RotateCcw,
  User,
  Wrench,
} from 'lucide-react';
import { PRESENTATION_FLOW } from '../data/prototypeData';
import { PrimaryTab, ScreenId, TicketPipelineStage } from '../types';

interface ShellLayoutProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onOpenProfile: () => void;
  onResetDemo: () => void;
  ticketStage: TicketPipelineStage;
  children: React.ReactNode;
}

const SCREEN_TO_TAB: Record<ScreenId, PrimaryTab> = {
  login: 'home',
  faq: 'home',
  home: 'home',
  'troubleshoot-2': 'troubleshoot',
  'troubleshoot-3': 'troubleshoot',
  'ticket-4': 'ticket',
  'ticket-5': 'ticket',
  'admin-6': 'admin',
  'admin-7': 'admin',
};

const SCREEN_HEADER_SUBTITLE: Record<ScreenId, string> = {
  login: 'Customer access',
  faq: 'FAQ & guide',
  home: 'Overview',
  'troubleshoot-2': 'Triage Step: 2 of 4 · Router Self-Check',
  'troubleshoot-3': 'Step 3 · Optical Diagnostics & Bot',
  'ticket-4': '1. Scan › 2. Diag › 3. Verify › 4. Book',
  'ticket-5': 'Step 5 of 5 · Final Stage Handover',
  'admin-6': 'DISPATCH QUEUE • STAFF VIEW',
  'admin-7': 'SERVICE ANALYTICS & SUMMARY',
};

export const ShellLayout: React.FC<ShellLayoutProps> = ({
  activeScreen,
  onNavigate,
  onOpenProfile,
  onResetDemo,
  ticketStage,
  children,
}) => {
  const activeTab = SCREEN_TO_TAB[activeScreen];
  const isAuthScreen = activeScreen === 'login';
  const showBottomTabs = !isAuthScreen;

  const currentFlowIndex = PRESENTATION_FLOW.findIndex((s) => s.id === activeScreen);

  const stageLabel: Record<TicketPipelineStage, string> = {
    reported: 'Reported',
    assigned: 'Assigned',
    dispatched: 'Dispatched',
    in_progress: 'In-Progress',
    resolved: 'Resolved',
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#0F172A] lg:flex">
      {/* Desktop Presentation Walkthrough Sidebar */}
      <aside className="hidden lg:flex lg:w-80 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white lg:sticky lg:top-0 lg:h-screen">
        <div className="border-b border-slate-100 px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#165CE6] text-white shadow-sm">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="font-sans text-sm font-extrabold tracking-tight text-slate-900">
                  FiberCam
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#165CE6]">
                  Customer Walkthrough Flow
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onResetDemo}
              title="Reset prototype flow"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-600">Ticket #T-502</span>
              <span
                className={`font-mono text-[11px] font-bold uppercase ${
                  ticketStage === 'resolved' ? 'text-emerald-600' : 'text-[#165CE6]'
                }`}
              >
                {stageLabel[ticketStage]}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Unit 204, Bldg B · Live synced Customer ↔ Tech
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1" aria-label="Customer support walkthrough steps">
          {PRESENTATION_FLOW.map((step) => {
            const isActive = step.id === activeScreen;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onNavigate(step.id)}
                className={`w-full rounded-xl px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'bg-[#EEF4FF] text-[#165CE6] ring-1 ring-[#165CE6]/25'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`inline-flex h-5 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[11px] font-bold ${
                        isActive
                          ? 'bg-[#165CE6] text-white'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {step.stepLabel}
                    </span>
                    <span className="truncate text-xs font-bold">{step.shortTitle}</span>
                  </div>
                  <span className="shrink-0 text-[10px] font-medium text-slate-400">
                    {step.roleLabel === 'Customer View'
                      ? 'Customer'
                      : step.roleLabel === 'Tech & Admin View'
                        ? 'Staff'
                        : 'Help'}
                  </span>
                </div>
                <p className="mt-1 pl-8 text-[11px] leading-snug text-slate-500 line-clamp-1">
                  {step.description}
                </p>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-100 p-3 flex items-center gap-2">
          <button
            type="button"
            disabled={currentFlowIndex <= 0}
            onClick={() =>
              currentFlowIndex > 0 && onNavigate(PRESENTATION_FLOW[currentFlowIndex - 1].id)
            }
            className="flex-1 min-h-[40px] rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
          >
            Prev Slide
          </button>
          <button
            type="button"
            disabled={currentFlowIndex >= PRESENTATION_FLOW.length - 1}
            onClick={() =>
              currentFlowIndex < PRESENTATION_FLOW.length - 1 &&
              onNavigate(PRESENTATION_FLOW[currentFlowIndex + 1].id)
            }
            className="flex-1 min-h-[40px] rounded-xl bg-[#165CE6] px-3 text-xs font-semibold text-white hover:bg-[#124CC2] disabled:opacity-40"
          >
            Next Slide
          </button>
        </div>
      </aside>

      {/* Main App Viewport */}
      <div className="flex min-h-screen flex-1 flex-col">
        {/* Sticky Compact App Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => onNavigate(isAuthScreen ? 'login' : 'home')}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#165CE6] text-white lg:hidden"
                aria-label="FiberCam Home"
              >
                <Activity className="h-4 w-4" />
              </button>
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  FIBERCAM CONSUMER PORTAL · Sophea Chan
                </p>
                <p className="truncate text-sm font-bold text-slate-900">
                  {SCREEN_HEADER_SUBTITLE[activeScreen]}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {activeScreen !== 'faq' && (
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  <HelpCircle className="h-3.5 w-3.5 text-[#165CE6]" />
                  FAQ &amp; guide
                </button>
              )}
              <button
                type="button"
                onClick={onOpenProfile}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                aria-label="Open customer profile"
              >
                <User className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Mobile Quick Step Strip so lecturers on mobile/tablet can also jump directly */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 bg-slate-50/80 px-4 py-1.5 lg:hidden">
            {PRESENTATION_FLOW.map((step) => {
              const active = step.id === activeScreen;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => onNavigate(step.id)}
                  className={`shrink-0 rounded-md px-2 py-1 text-[11px] font-semibold whitespace-nowrap ${
                    active
                      ? 'bg-[#165CE6] text-white'
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {step.stepLabel}. {step.shortTitle.replace('Step ', 'S')}
                </button>
              );
            })}
          </div>
        </header>

        {/* Sub-step bar inside Troubleshoot & Admin/Log */}
        {(activeScreen === 'troubleshoot-2' || activeScreen === 'troubleshoot-3') && (
          <div className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-2 sm:px-6">
              <button
                type="button"
                onClick={() => onNavigate('troubleshoot-2')}
                className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  activeScreen === 'troubleshoot-2'
                    ? 'bg-[#165CE6] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Step 2: Router LED Guide
              </button>
              <button
                type="button"
                onClick={() => onNavigate('troubleshoot-3')}
                className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  activeScreen === 'troubleshoot-3'
                    ? 'bg-[#165CE6] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Step 3: Diagnostic Bot &amp; Line Test
              </button>
            </div>
          </div>
        )}

        {(activeScreen === 'ticket-4' || activeScreen === 'ticket-5') && (
          <div className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-2 sm:px-6">
              <button
                type="button"
                onClick={() => onNavigate('ticket-4')}
                className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  activeScreen === 'ticket-4'
                    ? 'bg-[#165CE6] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Step 4: Repair Booking
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ticket-5')}
                className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  activeScreen === 'ticket-5'
                    ? 'bg-[#165CE6] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Step 5: Ticket Details &amp; Handover
              </button>
            </div>
          </div>
        )}

        {(activeScreen === 'admin-6' || activeScreen === 'admin-7') && (
          <div className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-2 sm:px-6">
              <button
                type="button"
                onClick={() => onNavigate('admin-6')}
                className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  activeScreen === 'admin-6'
                    ? 'bg-[#165CE6] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Step 6: Technician Mobile Queue
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admin-7')}
                className={`min-h-[38px] rounded-lg px-3.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  activeScreen === 'admin-7'
                    ? 'bg-[#165CE6] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                Step 7: Analytics &amp; Service Summary
              </button>
            </div>
          </div>
        )}

        {/* Main Screen Container */}
        <main className={`mx-auto w-full max-w-4xl flex-1 px-4 py-5 sm:px-6 ${showBottomTabs ? 'pb-24' : 'pb-8'}`}>
          {children}
        </main>

        {/* Bottom 4-Tab Bar (Fixed on Mobile, Clean Footer Bar inside Main Pane on Desktop) */}
        {showBottomTabs && (
          <nav
            aria-label="Primary app navigation"
            className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-sm lg:sticky lg:left-auto lg:right-auto"
          >
            <div className="mx-auto grid max-w-4xl grid-cols-4 px-2 py-1">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
                  activeTab === 'home' ? 'text-[#165CE6]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('troubleshoot-2')}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
                  activeTab === 'troubleshoot'
                    ? 'text-[#165CE6]'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Wrench className="h-4 w-4" />
                <span>Troubleshoot</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('ticket-4')}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
                  activeTab === 'ticket' ? 'text-[#165CE6]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <ClipboardList className="h-4 w-4" />
                <span>Ticket</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('admin-6')}
                className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold transition-colors ${
                  activeTab === 'admin' ? 'text-[#165CE6]' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {activeScreen === 'admin-7' ? (
                  <BarChart3 className="h-4 w-4" />
                ) : (
                  <CheckCircle2 className="h-4 w-4" />
                )}
                <span>Admin/Log</span>
              </button>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
};
