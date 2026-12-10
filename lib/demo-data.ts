export type Range = 'daily' | 'weekly' | 'monthly'
export type PanelStatus = 'healthy' | 'warning' | 'fault'

export interface Panel {
  id: number
  label: string
  status: PanelStatus
  health: number
  powerW: number
  tempC: number
  note: string
}

export interface Alert {
  id: number
  severity: 'critical' | 'warning' | 'info'
  panel: string
  title: string
  action: string
}

// Deterministic pseudo-random so server and client render identically.
function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280
  return x - Math.floor(x)
}

export const chartData: Record<Range, { label: string; kwh: number; expected: number }[]> = {
  daily: Array.from({ length: 24 }, (_, h) => {
    const curve = Math.max(0, Math.sin(((h - 6) / 12) * Math.PI))
    const expected = +(curve * 4.2).toFixed(2)
    return { label: `${String(h).padStart(2, '0')}:00`, expected, kwh: +(expected * (0.9 + seeded(h) * 0.1)).toFixed(2) }
  }),
  weekly: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => {
    const expected = 26
    return { label, expected, kwh: +(expected * (0.72 + seeded(i + 40) * 0.28)).toFixed(1) }
  }),
  monthly: Array.from({ length: 30 }, (_, i) => {
    const expected = 26
    return { label: `Day ${i + 1}`, expected, kwh: +(expected * (0.68 + seeded(i + 90) * 0.32)).toFixed(1) }
  }),
}

const faults: Record<number, { status: PanelStatus; health: number; note: string }> = {
  3: { status: 'warning', health: 74, note: 'Output below string average' },
  6: { status: 'fault', health: 41, note: 'Suspected bypass diode issue' },
  9: { status: 'warning', health: 68, note: 'Elevated temperature trend' },
}

export const panels: Panel[] = Array.from({ length: 12 }, (_, i) => {
  const f = faults[i + 1]
  const health = f ? f.health : Math.round(92 + seeded(i + 7) * 7)
  return {
    id: i + 1,
    label: `P${String(i + 1).padStart(2, '0')}`,
    status: f ? f.status : 'healthy',
    health,
    powerW: Math.round(health * 3.6),
    tempC: Math.round((f?.status === 'warning' ? 52 : f ? 58 : 38) + seeded(i + 3) * 4),
    note: f ? f.note : 'Operating normally',
  }
})

export const alerts: Alert[] = [
  { id: 1, severity: 'critical', panel: 'P06', title: 'Possible bypass diode failure', action: 'Inspect junction box and run an IV-curve check on this panel.' },
  { id: 2, severity: 'warning', panel: 'P09', title: 'Rising panel temperature', action: 'Check for shading, debris, or poor ventilation behind the panel.' },
  { id: 3, severity: 'warning', panel: 'P03', title: 'Output below string average', action: 'Clean the surface and verify connector integrity.' },
  { id: 4, severity: 'info', panel: 'System', title: 'Routine inspection due', action: 'Schedule the periodic visual and wiring inspection.' },
]
