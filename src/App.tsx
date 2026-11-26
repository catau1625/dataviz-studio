import { useCallback, useState } from 'react';
import { ChartColumnBig, Table2 } from 'lucide-react';
import { TopBar } from '@/sections/TopBar';
import { UploadZone } from '@/sections/UploadZone';
import { ConfigPanel } from '@/sections/ConfigPanel';
import { ChartPanel } from '@/sections/ChartPanel';
import { DataTable } from '@/sections/DataTable';
import type { ChartConfig, ParsedCsv } from '@/types';

type View = 'chart' | 'data';

function defaultConfig(data: ParsedCsv): ChartConfig {
  const firstNumeric = data.numericColumns[0];
  const firstCategory = data.columns.find((c) => !data.numericColumns.includes(c));
  return {
    type: 'bar',
    xColumn: firstCategory ?? data.columns[0],
    yColumns: firstNumeric ? [firstNumeric] : [],
  };
}

export default function App() {
  const [data, setData] = useState<ParsedCsv | null>(null);
  const [config, setConfig] = useState<ChartConfig | null>(null);
  const [view, setView] = useState<View>('chart');

  const handleData = useCallback((parsed: ParsedCsv) => {
    setData(parsed);
    setConfig(defaultConfig(parsed));
    setView('chart');
  }, []);

  const handleReset = useCallback(() => {
    setData(null);
    setConfig(null);
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <TopBar data={data} onReset={handleReset} />

      {data && config ? (
        <main className="flex flex-1 flex-col lg:h-[calc(100dvh-3.5rem)] lg:grid lg:grid-cols-[1fr_20rem] lg:overflow-hidden">
          <section className="flex min-h-[60vh] flex-1 flex-col lg:h-full lg:min-h-0 lg:overflow-hidden">
            <div className="flex gap-1 border-b border-border px-4 pt-3 sm:px-6" role="tablist">
              {(
                [
                  { id: 'chart', label: 'Gráfico', icon: ChartColumnBig },
                  { id: 'data', label: 'Datos', icon: Table2 },
                ] as const
              ).map((tab) => {
                const active = view === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setView(tab.id)}
                    className={`flex items-center gap-2 rounded-t-lg border-b-2 px-4 py-2 text-sm font-medium transition-colors duration-150 ${
                      active
                        ? 'border-primary text-primary'
                        : 'border-transparent text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <tab.icon className="h-4 w-4" aria-hidden />
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="flex-1 lg:min-h-0 lg:overflow-hidden">
              {view === 'chart' ? (
                <ChartPanel data={data} config={config} />
              ) : (
                <DataTable data={data} />
              )}
            </div>
          </section>

          <ConfigPanel data={data} config={config} onChange={setConfig} />
        </main>
      ) : (
        <UploadZone onData={handleData} />
      )}
    </div>
  );
}
