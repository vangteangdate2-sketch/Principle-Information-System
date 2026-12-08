import { PrototypeState, QueueTicketItem, ScreenId } from '../types';

export interface ScreenNavMeta {
  id: ScreenId;
  stepLabel: string;
  shortTitle: string;
  roleLabel: 'Customer View' | 'Help & Access' | 'Tech & Admin View';
  description: string;
}

export const PRESENTATION_FLOW: ScreenNavMeta[] = [
  {
    id: 'login',
    stepLabel: '01',
    shortTitle: 'Customer Login',
    roleLabel: 'Help & Access',
    description: 'Customer access screen & one-click consumer demo bypass',
  },
  {
    id: 'faq',
    stepLabel: '02',
    shortTitle: 'FAQ & Guide',
    roleLabel: 'Help & Access',
    description: 'Categorized account, LOS light & ticket instructions',
  },
  {
    id: 'home',
    stepLabel: '03',
    shortTitle: 'Customer Home',
    roleLabel: 'Customer View',
    description: 'Live optical node telemetry, UART trace & quick actions',
  },
  {
    id: 'troubleshoot-2',
    stepLabel: '04',
    shortTitle: 'Step 2: LED Self-Check',
    roleLabel: 'Customer View',
    description: 'ONT front panel status, patch check & 30s power timer',
  },
  {
    id: 'troubleshoot-3',
    stepLabel: '05',
    shortTitle: 'Step 3: OTDR & Bot',
    roleLabel: 'Customer View',
    description: 'Automated optical threshold check & regex triage bot',
  },
  {
    id: 'ticket-4',
    stepLabel: '06',
    shortTitle: 'Step 4: Repair Booking',
    roleLabel: 'Customer View',
    description: 'Pre-filled dispatch request with telemetry & priority flag',
  },
  {
    id: 'ticket-5',
    stepLabel: '07',
    shortTitle: 'Step 5: Staff Handover',
    roleLabel: 'Customer View',
    description: 'Live pipeline progress, hotspot voucher & Street 289 map',
  },
  {
    id: 'admin-6',
    stepLabel: '08',
    shortTitle: 'Step 6: Staff Queue',
    roleLabel: 'Tech & Admin View',
    description: 'Technician mobile dispatch queue & van trunk checklist',
  },
  {
    id: 'admin-7',
    stepLabel: '09',
    shortTitle: 'Step 7: Analytics Summary',
    roleLabel: 'Tech & Admin View',
    description: 'Service KPIs, fault breakdown, telemetry console & report',
  },
];

export const REPAIR_WINDOWS = [
  {
    id: 'Today Afternoon (14:00 - 16:00)',
    title: 'Today Afternoon (14:00 - 16:00)',
    subtitle: 'Field Tech Lead: Mr. Sokha on duty',
    recommended: true,
  },
  {
    id: 'Today Evening (16:30 - 18:30)',
    title: 'Today Evening (16:30 - 18:30)',
    subtitle: 'Standard evening residential maintenance shift',
    recommended: false,
  },
  {
    id: 'Tomorrow Morning (08:30 - 10:30)',
    title: 'Tomorrow Morning (08:30 - 10:30)',
    subtitle: 'Next morning optical team slot',
    recommended: false,
  },
];

export const OTHER_QUEUE_ITEMS: QueueTicketItem[] = [
  {
    id: 'T-504',
    title: 'Ticket #T-504',
    location: 'Unit 102',
    summary: 'Slow Wi-Fi AP throughput',
    priority: 'normal',
    status: 'in_queue',
    customerName: 'Dara Meas',
    logSnippet: [
      '[13:42:10] AP-B102 RSSI check: -68 dBm (2.4GHz interference)',
      '[13:42:12] Channel utilization at 84% on Ch 6',
      '[13:42:15] Recommendation: Re-channel AP to 5GHz Band 149 & inspect patch uplink',
    ],
  },
  {
    id: 'T-499',
    title: 'Ticket #T-499',
    location: 'Suite 208',
    summary: 'Replace bent patch cord',
    priority: 'normal',
    status: 'resolved',
    customerName: 'Kampuchea Design Co.',
    logSnippet: [
      '[10:15:04] Suite 208 ONT Rx dropped to -31.2 dBm',
      '[10:28:40] Tech K. Sovann replaced SC/APC 2m yellow simplex patch cord',
      '[10:31:02] Post-splice verification: -18.4 dBm (PASS)',
    ],
  },
];

export const INITIAL_PROTOTYPE_STATE: PrototypeState = {
  isAuthenticated: false,
  loginIdentifier: 'sophea.chan@fibercam-mail.kh',
  homeSpeedTestCount: 0,
  homePingMs: 12,
  homeRxPowerDbm: -19.1,
  uartLines: [
    'SYS_UP: 10482s | OLT_REG: REGISTERED',
    'PING 10.20.1.1 (ISP Gateway): 12.1 ms (0% loss)',
    '[FINISH] Test completed successfully at 14:08:22',
  ],
  ledChecks: {
    fiberFit: false,
    cableBend: false,
    powerCycle: false,
  },
  diagPingRetries: 0,
  diagOpticalDbm: -29.4,
  diagMessages: [
    {
      id: 'm1',
      sender: 'user',
      timestamp: '14:11',
      text: 'Help, my LOS red light is blinking and Wi-Fi disconnected!',
    },
    {
      id: 'm2',
      sender: 'bot',
      timestamp: '14:11',
      matchedRule: 'REGEX: /(los|red light|blink)/i',
      text: 'Detected critical optical loss (-29.4 dBm, Fault 410m-430m near Street 289). Automated rule flag_otdr_dispatch() == True. I recommend generating pre-filled Ticket #T-502 for local fiber splicing.',
    },
  ],
  ticketSubmitted: true,
  ticketStage: 'assigned',
  ticketForm: {
    customerName: 'Sophea Chan (ID: C-104)',
    location: 'Bldg B, Unit 204, Toul Kork District',
    faultType: 'Physical Fiber Cut (LOS Red) - Auto -38.4 dBm',
    repairWindow: 'Today Afternoon (14:00 - 16:00)',
    notes: 'Have remote work calls tomorrow morning, urgent please!',
    urgentPriority: true,
  },
  techOnDuty: true,
  vanInventory: {
    fusionCleaver: true,
    singleModeRoll: true,
  },
  submissionChecklist: {
    authFlow: true,
    ledGuide: true,
    otdrBot: true,
    dispatchQueue: true,
  },
  extraTelemetryLogs: [],
};

export const INITIAL_CONSOLE_STREAM = [
  '[14:08:22] GPON_NODE #B2-GPON-09 heartbeat OK (Rx -19.1 dBm)',
  '[14:11:04] ALERT: ONT FBC-KH-2024-88A LOS_EVENT triggered',
  '[14:11:05] OTDR_TRACE: Reflectance spike at 418m (Street 289 JB-A)',
  '[14:11:06] RULE_ENGINE: flag_otdr_dispatch() -> True (Rx -29.4 < -27.0)',
  '[14:12:30] TICKET #T-502 queued -> Assigned TECH-04 (Vireak San)',
];

export function evaluateBotReply(input: string): { reply: string; matchedRule: string } {
  const lower = input.toLowerCase();
  if (/(los|red|blink|cut|disconnect)/.test(lower)) {
    return {
      matchedRule: 'REGEX: /(los|red|blink|cut|disconnect)/i',
      reply:
        'LOS blinking red indicates signal loss below -27.0 dBm. OTDR locates a break 410m–430m outside Bldg B near Street 289. Please submit Ticket #T-502 for fusion splicing.',
    };
  }
  if (/(slow|speed|ping|lag|wifi|wi-fi)/.test(lower)) {
    return {
      matchedRule: 'REGEX: /(slow|speed|ping|lag|wifi)/i',
      reply:
        'Latency check shows 12 ms to ISP Gateway on normal nodes, but optical attenuation (-29.4 dBm) on your port can cause packet drops. Recommend cleaning SC/APC connector or escalating to Ticket #T-502.',
    };
  }
  if (/(confirm|yes|book|ticket|submit|help)/.test(lower)) {
    return {
      matchedRule: 'REGEX: /(confirm|yes|book|ticket|submit)/i',
      reply:
        'Triage packet locked with ONT Serial FBC-KH-2024-88A and Bldg B Unit 204. Tap "Generate Pre-Filled Ticket #T-502" below to enter the dispatch queue.',
    };
  }
  return {
    matchedRule: 'FALLBACK_RULE: default_triage_prompt()',
    reply:
      'Logged note to debug trace. Try keywords like "LOS", "red light", "slow speed", or "confirm" to test the automated regex triage parser, or proceed to Ticket #T-502.',
  };
}
