import { AreaChart, BarChart3, LineChart, PieChart, ScatterChart } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { ChartConfig, ChartType, ParsedCsv } from '@/types';

interface ConfigPanelProps {
  data: ParsedCsv;
  config: ChartConfig;
  onChange: (config: ChartConfig) => void;
}

const CHART_TYPES: { value: ChartType; label: string; icon: typeof BarChart3 }[] = [
  { value: 'bar', label: 'Barras', icon: BarChart3 },
  { value: 'line', label: 'Líneas', icon: LineChart },
  { value: 'area', label: 'Área', icon: AreaChart },
  { value: 'pie', label: 'Torta', icon: PieChart },
  { value: 'scatter', label: 'Dispersión', icon: ScatterChart },
];

export function ConfigPanel({ data, config, onChange }: ConfigPanelProps) {
  const isScatter = config.type === 'scatter';
  const xOptions = isScatter ? data.numericColumns : data.columns;

  const setType = (type: ChartType) => {
    const next: ChartConfig = { ...config, type };
    if (type === 'pie' && next.yColumns.length > 1) {
      next.yColumns = next.yColumns.slice(0, 1);
    }
    if (type === 'scatter' && !data.numericColumns.includes(next.xColumn)) {
      next.xColumn = data.numericColumns[0] ?? next.xColumn;
    }
    onChange(next);
  };

  const toggleY = (col: string) => {
    if (config.type === 'pie') {
      onChange({ ...config, yColumns: [col] });
      return;
    }
    const has = config.yColumns.includes(col);
    const next = has ? config.yColumns.filter((c) => c !== col) : [...config.yColumns, col];
    if (next.length === 0) return; // siempre al menos una serie
    onChange({ ...config, yColumns: next });
  };

  return (
    <aside className="flex w-full flex-col gap-6 border-t border-border bg-card/40 p-4 sm:p-6 lg:h-full lg:w-80 lg:overflow-y-auto lg:border-l lg:border-t-0">
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Filas', value: data.rowCount },
          { label: 'Columnas', value: data.columns.length },
          { label: 'Numéricas', value: data.numericColumns.length },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border border-border bg-secondary/60 px-3 py-2">
            <p className="font-mono text-lg font-semibold text-primary">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      <div>
        <Label className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Tipo de gráfico
        </Label>
        <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Tipo de gráfico">
          {CHART_TYPES.map((t) => {
            const active = config.type === t.value;
            return (
              <button
                key={t.value}
                type="button"
                role="radio"
                aria-checked={active}
                title={t.label}
                onClick={() => setType(t.value)}
                className={`flex h-11 items-center justify-center rounded-lg border transition-colors duration-150 ${
                  active
                    ? 'border-primary bg-primary/15 text-primary'
                    : 'border-border bg-secondary/40 text-muted-foreground hover:border-primary/50 hover:text-foreground'
                }`}
              >
                <t.icon className="h-5 w-5" aria-hidden />
                <span className="sr-only">{t.label}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-1.5 text-xs text-muted-foreground">
          {CHART_TYPES.find((t) => t.value === config.type)?.label}
        </p>
      </div>

      <div>
        <Label htmlFor="x-column" className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {config.type === 'pie' ? 'Etiquetas' : 'Eje X'}
        </Label>
        <Select value={config.xColumn} onValueChange={(v) => onChange({ ...config, xColumn: v })}>
          <SelectTrigger id="x-column">
            <SelectValue placeholder="Columna" />
          </SelectTrigger>
          <SelectContent>
            {xOptions.map((col) => (
              <SelectItem key={col} value={col}>
                {col}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {isScatter && (
          <p className="mt-1.5 text-xs text-muted-foreground">La dispersión requiere un eje X numérico.</p>
        )}
      </div>

      <div>
        <Label className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {config.type === 'pie' ? 'Valores' : 'Series (eje Y)'}
        </Label>
        <div className="flex flex-col gap-1 rounded-lg border border-border bg-secondary/30 p-2">
          {data.numericColumns.map((col) => {
            const checked = config.yColumns.includes(col);
            return (
              <label
                key={col}
                className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors duration-150 hover:bg-accent"
              >
                <Checkbox checked={checked} onCheckedChange={() => toggleY(col)} aria-label={col} />
                <span className="font-mono text-xs">{col}</span>
              </label>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
