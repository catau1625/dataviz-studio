import type { CellValue, ChartConfig, ParsedCsv } from '@/types';

export const CHART_COLORS = [
  '#f5b83d', // ámbar
  '#2dd4bf', // teal
  '#fb7185', // rosa
  '#38bdf8', // celeste
  '#a3e635', // lima
  '#a78bfa', // violeta
];

export const MAX_POINTS = 150;
const MAX_PIE_SLICES = 7;

function sampleRows<T>(rows: T[], max: number): T[] {
  if (rows.length <= max) return rows;
  const stride = rows.length / max;
  const out: T[] = [];
  for (let i = 0; i < max; i += 1) {
    out.push(rows[Math.floor(i * stride)]);
  }
  return out;
}

function asNumber(v: CellValue): number | null {
  return typeof v === 'number' && Number.isFinite(v) ? v : null;
}

export interface ChartRow {
  [key: string]: string | number | null;
}

export interface BuiltChartData {
  rows: ChartRow[];
  sampled: boolean;
  totalRows: number;
}

export function buildChartData(data: ParsedCsv, config: ChartConfig): BuiltChartData {
  const { xColumn, yColumns, type } = config;
  const totalRows = data.rows.length;

  if (type === 'pie') {
    const valueCol = yColumns[0];
    const groups = new Map<string, number>();
    for (const row of data.rows) {
      const label = String(row[xColumn] ?? 'Sin dato');
      const v = asNumber(row[valueCol]) ?? 0;
      groups.set(label, (groups.get(label) ?? 0) + v);
    }
    const sorted = [...groups.entries()].sort((a, b) => b[1] - a[1]);
    const top = sorted.slice(0, MAX_PIE_SLICES);
    const rest = sorted.slice(MAX_PIE_SLICES);
    const rows: ChartRow[] = top.map(([name, value]) => ({ name, value }));
    if (rest.length > 0) {
      rows.push({ name: 'Otros', value: rest.reduce((acc, [, v]) => acc + v, 0) });
    }
    return { rows, sampled: rest.length > 0, totalRows };
  }

  const sampledRows = sampleRows(data.rows, MAX_POINTS);
  const rows: ChartRow[] = sampledRows.map((row, i) => {
    const xVal = row[xColumn];
    const out: ChartRow = {
      x: type === 'scatter' ? (asNumber(xVal) ?? i) : String(xVal ?? `Fila ${i + 1}`),
    };
    for (const yCol of yColumns) {
      out[yCol] = asNumber(row[yCol]);
    }
    return out;
  });

  return { rows, sampled: sampledRows.length < totalRows, totalRows };
}

const compactFormatter = new Intl.NumberFormat('es-CL', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

const fullFormatter = new Intl.NumberFormat('es-CL', { maximumFractionDigits: 2 });

export function formatCompact(v: number): string {
  return compactFormatter.format(v);
}

export function formatFull(v: number): string {
  return fullFormatter.format(v);
}
