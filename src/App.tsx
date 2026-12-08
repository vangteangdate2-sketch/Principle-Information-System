/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AdminStep6Screen, AdminStep7Screen } from './components/AdminScreens';
import { FaqGuideScreen, LoginScreen } from './components/AuthAndHelp';
import { HomeScreen } from './components/HomeScreen';
import {
  CallTechnicianModal,
  ForgotPasswordModal,
  ProfileModal,
  ProjectReportModal,
  QueueLogModal,
} from './components/Modals';
import { ShellLayout } from './components/ShellLayout';
import { TicketStep4Screen, TicketStep5Screen } from './components/TicketScreens';
import { TroubleshootStep2Screen, TroubleshootStep3Screen } from './components/TroubleshootScreens';
import { INITIAL_PROTOTYPE_STATE, evaluateBotReply } from './data/prototypeData';
import { PrototypeState, QueueTicketItem, ScreenId, TicketPipelineStage } from './types';

function formatClockTime() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ss = String(now.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('login');
  const [state, setState] = useState<PrototypeState>(INITIAL_PROTOTYPE_STATE);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [selectedQueueItem, setSelectedQueueItem] = useState<QueueTicketItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  const handleSignIn = (identifier: string) => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      loginIdentifier: identifier,
    }));
    setActiveScreen('home');
    notify('Signed in as Sophea Chan (Customer Demo)');
  };

  const handleDemoBypass = () => {
    setState((prev) => ({ ...prev, isAuthenticated: true }));
    setActiveScreen('home');
    notify('Entered Customer Demo Workspace');
  };

  const handleRunSpeedTest = () => {
    const pingSamples = [11, 12, 13, 12];
    const rxSamples = [-19.1, -18.9, -19.2, -19.0];
    const stamp = formatClockTime();

    setState((prev) => {
      const nextCount = prev.homeSpeedTestCount + 1;
      const nextPing = pingSamples[nextCount % pingSamples.length];
      const nextRx = rxSamples[nextCount % rxSamples.length];
      return {
        ...prev,
        homeSpeedTestCount: nextCount,
        homePingMs: nextPing,
        homeRxPowerDbm: nextRx,
        uartLines: [
          `SYS_UP: ${10482 + nextCount * 14}s | OLT_REG: REGISTERED`,
          `PING 10.20.1.1 (ISP Gateway): ${nextPing}.0 ms (0% loss) | Rx ${nextRx.toFixed(1)} dBm`,
          `[FINISH] Test completed successfully at ${stamp}`,
        ],
        extraTelemetryLogs: [
          ...prev.extraTelemetryLogs,
          `[${stamp}] SPEED_TEST #${nextCount}: Gateway ${nextPing} ms, Rx ${nextRx.toFixed(1)} dBm`,
        ],
      };
    });
    notify('GPON UART speed & optical power sample updated');
  };

  const handleToggleLedCheck = (key: 'fiberFit' | 'cableBend' | 'powerCycle') => {
    setState((prev) => ({
      ...prev,
      ledChecks: {
        ...prev.ledChecks,
        [key]: !prev.ledChecks[key],
      },
    }));
  };

  const handleCompletePowerCycle = useCallback(() => {
    setState((prev) => ({
      ...prev,
      ledChecks: {
        ...prev.ledChecks,
        powerCycle: true,
      },
    }));
    notify('30-second power cycle check verified');
  }, [notify]);

  const handleRetryPingTrace = () => {
    const stamp = formatClockTime();
    setState((prev) => {
      const nextRetries = prev.diagPingRetries + 1;
      const nextDbm = nextRetries % 2 === 1 ? -29.6 : -29.4;
      return {
        ...prev,
        diagPingRetries: nextRetries,
        diagOpticalDbm: nextDbm,
        extraTelemetryLogs: [
          ...prev.extraTelemetryLogs,
          `[${stamp}] OTDR_RETEST #${nextRetries}: Rx ${nextDbm.toFixed(1)} dBm -> flag_otdr_dispatch() == True`,
        ],
      };
    });
    notify('Re-ran OTDR threshold trace: critical optical loss confirmed');
  };

  const handleSendBotMessage = (text: string) => {
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const { reply, matchedRule } = evaluateBotReply(text);

    setState((prev) => ({
      ...prev,
      diagMessages: [
        ...prev.diagMessages,
        {
          id: `u-${Date.now()}`,
          sender: 'user',
          timestamp: hhmm,
          text,
        },
        {
          id: `b-${Date.now() + 1}`,
          sender: 'bot',
          timestamp: hhmm,
          text: reply,
          matchedRule,
        },
      ],
    }));
  };

  const handleSubmitTicket = () => {
    const stamp = formatClockTime();
    setState((prev) => ({
      ...prev,
      ticketSubmitted: true,
      ticketStage: 'assigned',
      extraTelemetryLogs: [
        ...prev.extraTelemetryLogs,
        `[${stamp}] TICKET #T-502 submitted (${prev.ticketForm.repairWindow}) -> TECH-04 Assigned`,
      ],
    }));
    setActiveScreen('ticket-5');
    notify('Ticket #T-502 submitted to support dispatch queue');
  };

  const handleUpdateTicketStage = (stage: TicketPipelineStage) => {
    const stamp = formatClockTime();
    setState((prev) => ({
      ...prev,
      ticketStage: stage,
      extraTelemetryLogs: [
        ...prev.extraTelemetryLogs,
        `[${stamp}] TECH_SYNC #T-502 status -> ${stage.toUpperCase()}`,
      ],
    }));
    notify(`Ticket #T-502 updated to ${stage.replace('_', ' ')}`);
  };

  const handleResetDemo = () => {
    setState(INITIAL_PROTOTYPE_STATE);
    setActiveScreen('login');
    notify('Prototype demo reset to initial state');
  };

  return (
    <>
      <ShellLayout
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
        onOpenProfile={() => setShowProfileModal(true)}
        onResetDemo={handleResetDemo}
        ticketStage={state.ticketStage}
      >
        {activeScreen === 'login' && (
          <LoginScreen
            defaultIdentifier={state.loginIdentifier}
            onSignIn={handleSignIn}
            onDemoBypass={handleDemoBypass}
            onOpenForgot={() => setShowForgotModal(true)}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'faq' && <FaqGuideScreen onNavigate={setActiveScreen} />}

        {activeScreen === 'home' && (
          <HomeScreen
            pingMs={state.homePingMs}
            rxPowerDbm={state.homeRxPowerDbm}
            uartLines={state.uartLines}
            onRunSpeedTest={handleRunSpeedTest}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'troubleshoot-2' && (
          <TroubleshootStep2Screen
            ledChecks={state.ledChecks}
            onToggleCheck={handleToggleLedCheck}
            onCompletePowerCycle={handleCompletePowerCycle}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'troubleshoot-3' && (
          <TroubleshootStep3Screen
            opticalDbm={state.diagOpticalDbm}
            messages={state.diagMessages}
            onRetryPingTrace={handleRetryPingTrace}
            onSendBotMessage={handleSendBotMessage}
            onNavigate={setActiveScreen}
          />
        )}

        {activeScreen === 'ticket-4' && (
          <TicketStep4Screen
            form={state.ticketForm}
            onUpdateForm={(patch) =>
              setState((prev) => ({
                ...prev,
                ticketForm: { ...prev.ticketForm, ...patch },
              }))
            }
            onSubmitTicket={handleSubmitTicket}
          />
        )}

        {activeScreen === 'ticket-5' && (
          <TicketStep5Screen
            ticketStage={state.ticketStage}
            form={state.ticketForm}
            onNavigate={setActiveScreen}
            onCallTech={() => setShowCallModal(true)}
            onCopySuccess={() => notify('Copied temporary voucher FIBERCAM-4G-BACKUP')}
          />
        )}

        {activeScreen === 'admin-6' && (
          <AdminStep6Screen
            state={state}
            onToggleShift={() =>
              setState((prev) => ({ ...prev, techOnDuty: !prev.techOnDuty }))
            }
            onUpdateTicketStage={handleUpdateTicketStage}
            onToggleVanItem={(key) =>
              setState((prev) => ({
                ...prev,
                vanInventory: {
                  ...prev.vanInventory,
                  [key]: !prev.vanInventory[key],
                },
              }))
            }
            onInspectLog={(item) => setSelectedQueueItem(item)}
          />
        )}

        {activeScreen === 'admin-7' && (
          <AdminStep7Screen
            state={state}
            onToggleChecklist={(key) =>
              setState((prev) => ({
                ...prev,
                submissionChecklist: {
                  ...prev.submissionChecklist,
                  [key]: !prev.submissionChecklist[key],
                },
              }))
            }
            onOpenReportModal={() => setShowReportModal(true)}
          />
        )}
      </ShellLayout>

      {/* Non-blocking Toast Banner */}
      {toastMessage && (
        <div className="fixed bottom-20 right-4 z-50 flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg lg:bottom-6">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* In-App Modals */}
      {showForgotModal && (
        <ForgotPasswordModal
          defaultIdentifier={state.loginIdentifier}
          onClose={() => setShowForgotModal(false)}
        />
      )}

      {showCallModal && <CallTechnicianModal onClose={() => setShowCallModal(false)} />}

      {selectedQueueItem && (
        <QueueLogModal item={selectedQueueItem} onClose={() => setSelectedQueueItem(null)} />
      )}

      {showProfileModal && (
        <ProfileModal
          onOpenFaq={() => setActiveScreen('faq')}
          onSignOut={() => setActiveScreen('login')}
          onResetDemo={handleResetDemo}
          onClose={() => setShowProfileModal(false)}
        />
      )}

      {showReportModal && (
        <ProjectReportModal state={state} onClose={() => setShowReportModal(false)} />
      )}
    </>
  );
}
