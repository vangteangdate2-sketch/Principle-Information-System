export type ScreenId =
  | 'login'
  | 'faq'
  | 'home'
  | 'troubleshoot-2'
  | 'troubleshoot-3'
  | 'ticket-4'
  | 'ticket-5'
  | 'admin-6'
  | 'admin-7';

export type PrimaryTab = 'home' | 'troubleshoot' | 'ticket' | 'admin';

export type TicketPipelineStage = 'reported' | 'assigned' | 'dispatched' | 'in_progress' | 'resolved';

export interface TicketBookingForm {
  customerName: string;
  location: string;
  faultType: string;
  repairWindow: string;
  notes: string;
  urgentPriority: boolean;
}

export interface DiagnosticChatMessage {
  id: string;
  sender: 'user' | 'bot';
  timestamp: string;
  text: string;
  matchedRule?: string;
}

export interface QueueTicketItem {
  id: string;
  title: string;
  location: string;
  summary: string;
  priority: 'urgent' | 'normal';
  status: 'in_queue' | 'dispatched' | 'in_progress' | 'resolved';
  customerName?: string;
  distance?: string;
  tools?: string[];
  logSnippet: string[];
}

export interface PrototypeState {
  isAuthenticated: boolean;
  loginIdentifier: string;
  homeSpeedTestCount: number;
  homePingMs: number;
  homeRxPowerDbm: number;
  uartLines: string[];
  ledChecks: {
    fiberFit: boolean;
    cableBend: boolean;
    powerCycle: boolean;
  };
  diagPingRetries: number;
  diagOpticalDbm: number;
  diagMessages: DiagnosticChatMessage[];
  ticketSubmitted: boolean;
  ticketStage: TicketPipelineStage;
  ticketForm: TicketBookingForm;
  techOnDuty: boolean;
  vanInventory: {
    fusionCleaver: boolean;
    singleModeRoll: boolean;
  };
  submissionChecklist: {
    authFlow: boolean;
    ledGuide: boolean;
    otdrBot: boolean;
    dispatchQueue: boolean;
  };
  extraTelemetryLogs: string[];
}
