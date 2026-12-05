import { useCallback, useRef, useState } from 'react';
import { AlertCircle, FileUp, Sparkles, Table2, Download, ShieldCheck } from 'lucide-react';
import { SAMPLE_DATASETS } from '@/lib/samples';
import { parseCsv, readFileAsText } from '@/lib/csv';
import type { ParsedCsv } from '@/types';

interface UploadZoneProps {
  onData: (data: ParsedCsv) => void;
}

const FEATURES = [
  { icon: Table2, title: 'Vista previa de datos', text: 'Inspecciona tu tabla antes de graficar' },
  { icon: Sparkles, title: '5 tipos de gráfico', text: 'Barras, líneas, áreas, torta y dispersión' },
  { icon: Download, title: 'Exporta en PNG', text: 'Descarga tu gráfico en alta resolución' },
  { icon: ShieldCheck, title: '100% privado', text: 'Todo se procesa en tu navegador, nada se sube' },
];

export function UploadZone({ onData }: UploadZoneProps) {
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      try {
        const text = await readFileAsText(file);
        onData(parseCsv(text, file.name));
      } catch (e) {
        setError(e instanceof Error ? e.message : 'No se pudo procesar el archivo.');
      }
    },
    [onData],
  );

  const handleSample = useCallback(
    (sampleId: string) => {
      const sample = SAMPLE_DATASETS.find((s) => s.id === sampleId);
      if (!sample) return;
      setError(null);
      try {
        onData(parseCsv(sample.csv, sample.fileName));
      } catch (e) {
        setError(e instanceof Error ? e.message : 'No se pudo cargar el ejemplo.');
      }
    },
    [onData],
  );

  return (
    <main className="flex flex-1 flex-col items-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-3xl">
        <p className="mb-3 text-center font-mono text-xs uppercase tracking-[0.3em] text-primary">
          csv → gráfico en segundos
        </p>
        <h1 className="text-center text-3xl font-bold tracking-tight sm:text-5xl">
          Convierte tus CSV en
          <br />
          gráficos interactivos
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted-foreground">
          Arrastra un archivo, explora los datos y genera visualizaciones listas para exportar.
          Sin cuentas, sin servidores: todo ocurre en tu navegador.
        </p>

        <div
          role="button"
          tabIndex={0}
          aria-label="Zona para soltar un archivo CSV"
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragging(false);
            const file = e.dataTransfer.files?.[0];
            if (file) void handleFile(file);
          }}
          className={`mt-10 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 transition-colors duration-200 ${
            dragging
              ? 'border-primary bg-primary/10'
              : 'border-border bg-card/50 hover:border-primary/60 hover:bg-card'
          }`}
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <FileUp className="h-7 w-7" aria-hidden />
          </span>
          <p className="mt-4 text-lg font-medium">
            {dragging ? 'Suelta tu archivo aquí' : 'Arrastra tu CSV aquí'}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            o <span className="font-medium text-primary underline underline-offset-4">haz clic para elegirlo</span> — .csv, .tsv, .txt
          </p>
          <input
            ref={inputRef}
            type="file"
            accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) void handleFile(file);
              e.target.value = '';
            }}
          />
        </div>

        {error && (
          <div
            role="alert"
            className="mt-4 flex items-center gap-3 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden />
            {error}
          </div>
        )}

        <div className="mt-10">
          <p className="mb-4 text-center text-sm text-muted-foreground">
            ¿Sin archivo a mano? Prueba con un dataset de ejemplo:
          </p>
          <div className="grid gap-3 sm:grid-cols-3">
            {SAMPLE_DATASETS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => handleSample(sample.id)}
                className="group rounded-xl border border-border bg-card p-4 text-left transition-colors duration-200 hover:border-primary/60 hover:bg-accent"
              >
                <p className="font-medium group-hover:text-primary">{sample.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{sample.description}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-6 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="flex flex-col items-start gap-2">
              <f.icon className="h-5 w-5 text-primary" aria-hidden />
              <p className="text-sm font-medium">{f.title}</p>
              <p className="text-sm text-muted-foreground">{f.text}</p>
            </div>
          ))}
        </div>

        <p className="mt-14 text-center text-xs text-muted-foreground">
          Un proyecto de{' '}
          <a
            href="https://katanacreacionesweb.cl"
            target="_blank"
            rel="noopener"
            className="font-medium text-primary underline underline-offset-4 hover:opacity-80"
          >
            Katana Creaciones Web
          </a>
          {' '}⚔️
        </p>
      </div>
    </main>
  );
}
