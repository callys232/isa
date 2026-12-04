import { readDbFile, writeDbFile } from "@/src/lib/db";

export type IotDeviceType = "soil_texture" | "fish_pond" | "water_geepee" | "farm_rover";
export type CommandAckStatus = "ACKNOWLEDGED" | "PENDING" | "STALE";

export interface IotDeviceRecord {
  deviceId: string;
  ownerId: string;
  name: string;
  type: IotDeviceType;
  zone: string;
  online: boolean;
  lastSeen: string;
  metrics: Record<string, number | string>;
  relayState?: "ON" | "OFF";
  commandStatus?: CommandAckStatus;
  lastAckAt?: string;
  alert?: string;
}

const DEFAULT_DEVICES: IotDeviceRecord[] = [
  {
    deviceId: "ISA-SOIL-001",
    ownerId: "demo-farmer",
    name: "Soil & Texture Kit #1",
    type: "soil_texture",
    zone: "Maize Block A (Kano)",
    online: true,
    lastSeen: new Date().toISOString(),
    metrics: { moisturePct: 38, ph: 6.4, tempC: 27, texture: "Sandy Loam" },
    commandStatus: "ACKNOWLEDGED",
    lastAckAt: new Date().toISOString(),
  },
  {
    deviceId: "ISA-POND-002",
    ownerId: "demo-farmer",
    name: "Fish Pond Monitor #1",
    type: "fish_pond",
    zone: "Catfish Pond B",
    online: true,
    lastSeen: new Date().toISOString(),
    metrics: { dissolvedO2: 5.8, ph: 7.1, ammoniaPpm: 0.03, waterTempC: 26 },
    commandStatus: "ACKNOWLEDGED",
    lastAckAt: new Date().toISOString(),
  },
  {
    deviceId: "ISA-TANK-003",
    ownerId: "demo-farmer",
    name: "Geepee Tank & Pump Control",
    type: "water_geepee",
    zone: "Main 5,000L Overhead Tank",
    online: true,
    lastSeen: new Date().toISOString(),
    metrics: { tankLevelPct: 74, flowLpm: 28 },
    relayState: "ON",
    commandStatus: "ACKNOWLEDGED",
    lastAckAt: new Date().toISOString(),
  },
  {
    deviceId: "ISA-ROVER-004",
    ownerId: "demo-farmer",
    name: "ISA Farm Rover #1",
    type: "farm_rover",
    zone: "Tomato Ridge C",
    online: true,
    lastSeen: new Date().toISOString(),
    metrics: { batteryPct: 86, ndviScore: 0.78, areaCoveredHa: 6.4 },
    commandStatus: "ACKNOWLEDGED",
    lastAckAt: new Date().toISOString(),
  },
];

const STALE_MS = 10 * 60 * 1000;

export function getIotDevices(): IotDeviceRecord[] {
  const list = readDbFile<IotDeviceRecord[]>("iotDevices", DEFAULT_DEVICES);
  const now = Date.now();
  return list.map(d => {
    const age = now - new Date(d.lastSeen).getTime();
    const isStale = Number.isNaN(age) || age > STALE_MS;
    return {
      ...d,
      online: !isStale,
      commandStatus: isStale ? "STALE" : d.commandStatus ?? "ACKNOWLEDGED",
    };
  });
}

export function evaluateAlert(type: IotDeviceType, metrics: Record<string, number | string>): string | undefined {
  if (type === "fish_pond" && Number(metrics.dissolvedO2 ?? 6) < 4.0) {
    return "CRITICAL: Low Dissolved Oxygen (<4.0 mg/L) — activate pond aerator immediately.";
  }
  if (type === "water_geepee" && Number(metrics.tankLevelPct ?? 50) < 20) {
    return "LOW WATER: Geepee tank below 20% — pump start recommended.";
  }
  if (type === "soil_texture" && Number(metrics.moisturePct ?? 40) < 25) {
    return "DRY SOIL: Moisture below 25% — schedule irrigation cycle.";
  }
  return undefined;
}

export function upsertIotTelemetry(payload: {
  deviceId: string;
  ownerId?: string;
  type?: IotDeviceType;
  name?: string;
  zone?: string;
  metrics?: Record<string, number | string>;
  relayState?: "ON" | "OFF";
  acknowledge?: boolean;
}): IotDeviceRecord {
  const devices = readDbFile<IotDeviceRecord[]>("iotDevices", [...DEFAULT_DEVICES]);
  const idx = devices.findIndex(d => d.deviceId === payload.deviceId);
  const nowIso = new Date().toISOString();

  if (idx >= 0) {
    const existing = devices[idx];
    const nextMetrics = { ...existing.metrics, ...(payload.metrics ?? {}) };
    const isRelayCommand = payload.relayState !== undefined && !payload.acknowledge;
    const next: IotDeviceRecord = {
      ...existing,
      online: true,
      lastSeen: nowIso,
      metrics: nextMetrics,
      relayState: payload.relayState ?? existing.relayState,
      commandStatus: isRelayCommand ? "PENDING" : "ACKNOWLEDGED",
      lastAckAt: isRelayCommand ? existing.lastAckAt : nowIso,
      alert: evaluateAlert(existing.type, nextMetrics),
    };
    devices[idx] = next;
    writeDbFile("iotDevices", devices);
    return next;
  }

  const type = payload.type ?? "soil_texture";
  const metrics = payload.metrics ?? {};
  const created: IotDeviceRecord = {
    deviceId: payload.deviceId,
    ownerId: payload.ownerId ?? "demo-farmer",
    name: payload.name ?? `ISA Device ${payload.deviceId}`,
    type,
    zone: payload.zone ?? "Assigned Farm Zone",
    online: true,
    lastSeen: nowIso,
    metrics,
    relayState: payload.relayState,
    commandStatus: "ACKNOWLEDGED",
    lastAckAt: nowIso,
    alert: evaluateAlert(type, metrics),
  };
  devices.unshift(created);
  writeDbFile("iotDevices", devices);
  return created;
}
