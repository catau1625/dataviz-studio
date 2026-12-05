import { BarChart3, ExternalLink, FileSpreadsheet, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ParsedCsv } from '@/types';

interface TopBarProps {
  data: ParsedCsv | null;
  onReset: () => void;
}

export function TopBar({ data, onReset }: TopBarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-card/60 px-4 backdrop-blur sm:px-6">
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <BarChart3 className="h-4 w-4" aria-hidden />
        </span>
        <span className="text-base font-semibold tracking-tight">DataViz Studio</span>
        {data && (
          <span className="hidden items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground sm:flex">
            <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden />
            {data.fileName}
          </span>
        )}
      </div>
      <div className="flex items-center gap-2">
        <a
          href="https://katanacreacionesweb.cl"
          target="_blank"
          rel="noopener"
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-primary"
        >
          <span className="hidden sm:inline">Katana Creaciones Web</span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
        </a>
        {data && (
          <Button variant="outline" size="sm" onClick={onReset}>
            <RotateCcw className="mr-2 h-4 w-4" aria-hidden />
            Nuevo dataset
          </Button>
        )}
      </div>
    </header>
  );
}
