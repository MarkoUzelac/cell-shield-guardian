import type { CellTower, IMSIRecord, Alert, MetadataResult, ScanStatus } from '@/types/signal';
import { DEFAULT_COUNTRY, type CountryOperators } from './worldOperators';

/**
 * This web application does not have access to Android TelephonyManager,
 * SubscriptionManager, baseband diagnostics, or RTL-SDR hardware.
 *
 * Never synthesize cell IDs, IMSIs, signal levels, handovers, or threat alerts
 * and present them as measurements. The compatibility helpers below return
 * empty/unavailable states until a real, authorized native telemetry source
 * is integrated.
 */
export const RADIO_TELEMETRY_AVAILABLE = false;
export const RADIO_TELEMETRY_NOTICE =
  'Radio telemetry is unavailable in this browser build. No IMSI-catcher or cell-tower threat conclusion can be made.';

/** No live cell-tower samples are available in the browser build. */
export const generateCellTowersAroundLocation = (
  _baseLat: number,
  _baseLng: number,
  _count = 10,
  _country: CountryOperators = DEFAULT_COUNTRY,
): CellTower[] => [];

/** @deprecated Use a native, consented telemetry provider; this returns no data. */
export const generateMockCellTowers = (_count = 10): CellTower[] => [];

/** No IMSI/TMSI values are collected by this browser build. */
export const generateMockIMSIRecords = (
  _count = 20,
  _country: CountryOperators = DEFAULT_COUNTRY,
): IMSIRecord[] => [];

/** No synthetic alert should ever be shown as a detected threat. */
export const generateMockAlerts = (): Alert[] => [];

/** No file is selected or analyzed until a real file is supplied by the user. */
export const generateMockMetadata = (): MetadataResult => ({
  filename: 'No file selected',
  fileType: 'unavailable',
  fileSize: 0,
  extractedAt: new Date(),
  metadata: {},
  privacyRisks: [],
});

/** No SDR scan or radio hardware connection exists in this browser build. */
export const generateMockScanStatus = (): ScanStatus => ({
  isScanning: false,
  frequency: 'Unavailable — no radio hardware connected',
  samplesCollected: 0,
  deviceStatus: 'disconnected',
});

/**
 * @deprecated Real-time IMSI monitoring requires a native telemetry provider.
 * This compatibility function intentionally emits no records or alerts.
 */
export const simulateRealtimeIMSI = (
  _callback: (record: IMSIRecord) => void,
  _onAlert?: (record: IMSIRecord) => void,
  _country: CountryOperators = DEFAULT_COUNTRY,
): (() => void) => () => undefined;

/**
 * @deprecated No synthetic alert stream is generated in this browser build.
 */
export const simulateRealtimeAlert = (
  _callback: (alert: Alert) => void,
  _onSound?: (type: Alert['type']) => void,
): (() => void) => () => undefined;
