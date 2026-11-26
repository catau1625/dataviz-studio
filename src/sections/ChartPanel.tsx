import { useMemo, useRef, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  buildChartData,
  CHART_COLORS,
  formatCompact,
  formatFull,
  type ChartRow,
} from '@/lib/chart-data';
import { exportNodeAsPng } from '@/lib/export';
import type { ChartConfig, ParsedCsv } from '@/types';

interface ChartPanelProps {
  data: ParsedCsv;
  config: ChartConfig;
}

interface TooltipEntry {
  name?: string;
  value?: number | string;
  color?: string;
  payload?: ChartRow;
}

function ChartTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-lg">
      {label !== undefined && label !== '' && (
        <p className="mb-1 font-mono text-xs text-muted-foreground">{String(label)}</p>
      )}
      {payload.map((entry, i) => (
        <p key={i} className="flex items-center gap-2 font-mono text-xs">
          <span
            className="inline-block h-2.5 w-2.5 rounded-sm"
            style={{ backgroundColor: entry.color ?? CHART_COLORS[0] }}
          />
          <span className="text-muted-foreground">{entry.name}:</span>
          <span className="font-semibold text-foreground">
            {typeof entry.value === 'number' ? formatFull(entry.value) : entry.value}
          </span>
        </p>
      ))}
    </div>
  );
}

const AXIS_TICK = { fill: 'hsl(35 9% 58%)', fontSize: 11, fontFamily: 'IBM Plex Mono, monospace' };
const GRID_STROKE = 'hsl(30 6% 19%)';

export function ChartPanel({ data, config }: ChartPanelProps) {
  const chartRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const built = useMemo(() => buildChartData(data, config), [data, config]);

  const handleExport = async () => {
    if (!chartRef.current || exporting) return;
    setExporting(true);
    try {
      const base = data.fileName.replace(/\.[^.]+$/, '') || 'grafico';
      await exportNodeAsPng(chartRef.current, `dataviz-${base}-${config.type}`);
    } finally {
      setExporting(false);
    }
  };

  const { xColumn, yColumns, type } = config;
  const isCategoryX = type !== 'scatter';

  // Recharts ignora hijos dentro de Fragment: devolver un array con keys
  const axisComponents = () => [
    <CartesianGrid key="grid" stroke={GRID_STROKE} strokeDasharray="3 6" vertical={false} />,
    <XAxis
      key="x"
      dataKey="x"
      type={isCategoryX ? 'category' : 'number'}
      tick={AXIS_TICK}
      tickLine={false}
      axisLine={{ stroke: GRID_STROKE }}
      tickMargin={8}
      tickFormatter={isCategoryX ? undefined : (v: number) => formatCompact(v)}
      name={xColumn}
    />,
    <YAxis
      key="y"
      tick={AXIS_TICK}
      tickLine={false}
      axisLine={false}
      tickFormatter={(v: number) => formatCompact(v)}
      width={56}
    />,
    <Tooltip key="tooltip" content={<ChartTooltip />} cursor={{ fill: 'hsl(35 10% 16% / 0.4)' }} />,
    ...(yColumns.length > 1
      ? [<Legend key="legend" wrapperStyle={{ fontSize: 12, fontFamily: 'IBM Plex Mono, monospace' }} />]
      : []),
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <p className="truncate font-mono text-sm text-muted-foreground">
            <span className="text-foreground">{yColumns.join(' · ')}</span>
            {' por '}
            <span className="text-foreground">{xColumn}</span>
          </p>
          {built.sampled && type !== 'pie' && (
            <p className="text-xs text-muted-foreground">
              Mostrando {built.rows.length} de {built.totalRows} filas (muestreo uniforme)
            </p>
          )}
          {built.sampled && type === 'pie' && (
            <p className="text-xs text-muted-foreground">Categorías menores agrupadas en "Otros"</p>
          )}
        </div>
        <Button size="sm" onClick={handleExport} disabled={exporting}>
          {exporting ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Download className="mr-2 h-4 w-4" aria-hidden />
          )}
          Exportar PNG
        </Button>
      </div>

      <div className="bg-grid-dots flex-1 p-4 sm:p-6 lg:min-h-0 lg:overflow-hidden">
        <div ref={chartRef} className="mx-auto h-full min-h-[320px] w-full max-w-5xl rounded-xl bg-background/60 p-4">
          <ResponsiveContainer width="100%" height="100%" minHeight={300}>
            {type === 'bar' ? (
              <BarChart data={built.rows} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                {axisComponents()}
                {yColumns.map((col, i) => (
                  <Bar
                    isAnimationActive={false}
                    key={col}
                    dataKey={col}
                    fill={CHART_COLORS[i % CHART_COLORS.length]}
                    radius={[4, 4, 0, 0]}
                    maxBarSize={56}
                  />
                ))}
              </BarChart>
            ) : type === 'line' ? (
              <LineChart data={built.rows} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                {axisComponents()}
                {yColumns.map((col, i) => (
                  <Line
                    isAnimationActive={false}
                    key={col}
                    type="monotone"
                    dataKey={col}
                    stroke={CHART_COLORS[i % CHART_COLORS.length]}
                    strokeWidth={2.5}
                    dot={built.rows.length <= 40}
                    activeDot={{ r: 5 }}
                  />
                ))}
              </LineChart>
            ) : type === 'area' ? (
              <AreaChart data={built.rows} margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                {axisComponents()}
                {yColumns.map((col, i) => (
                  <Area
                    isAnimationActive={false}
                    key={col}
                    type="monotone"
                    dataKey={col}
                    stroke={CHART_COLORS[i % CHART_COLORS.length]}
                    fill={CHART_COLORS[i % CHART_COLORS.length]}
                    fillOpacity={0.18}
                    strokeWidth={2.5}
                  />
                ))}
              </AreaChart>
            ) : type === 'scatter' ? (
              <ScatterChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                {axisComponents()}
                {yColumns.map((col, i) => (
                  <Scatter
                    isAnimationActive={false}
                    key={col}
                    name={col}
                    data={built.rows}
                    dataKey={col}
                    fill={CHART_COLORS[i % CHART_COLORS.length]}
                    fillOpacity={0.85}
                  />
                ))}
              </ScatterChart>
            ) : (
              <PieChart margin={{ top: 8, right: 8, bottom: 8, left: 8 }}>
                <Tooltip content={<ChartTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'IBM Plex Mono, monospace' }} />
                <Pie
                  isAnimationActive={false}
                  data={built.rows}
                  dataKey="value"
                  nameKey="name"
                  innerRadius="45%"
                  outerRadius="75%"
                  paddingAngle={3}
                  strokeWidth={0}
                >
                  {built.rows.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
