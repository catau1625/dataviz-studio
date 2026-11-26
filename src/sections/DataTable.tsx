import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatFull } from '@/lib/chart-data';
import type { ParsedCsv } from '@/types';

const MAX_PREVIEW_ROWS = 200;

export function DataTable({ data }: { data: ParsedCsv }) {
  const rows = data.rows.slice(0, MAX_PREVIEW_ROWS);
  const numericSet = new Set(data.numericColumns);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-4 py-3 sm:px-6">
        <p className="font-mono text-sm text-muted-foreground">
          Vista previa — {rows.length} de {data.rowCount} filas
        </p>
      </div>
      <div className="flex-1 overflow-auto">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-card">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-12 font-mono text-xs text-muted-foreground">#</TableHead>
              {data.columns.map((col) => (
                <TableHead
                  key={col}
                  className={`font-mono text-xs ${numericSet.has(col) ? 'text-right text-primary' : ''}`}
                >
                  {col}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, i) => (
              <TableRow key={i}>
                <TableCell className="font-mono text-xs text-muted-foreground">{i + 1}</TableCell>
                {data.columns.map((col) => {
                  const v = row[col];
                  const isNum = typeof v === 'number';
                  return (
                    <TableCell
                      key={col}
                      className={isNum ? 'text-right font-mono text-sm' : 'text-sm'}
                    >
                      {v === null || v === undefined ? (
                        <span className="text-muted-foreground">—</span>
                      ) : isNum ? (
                        formatFull(v)
                      ) : (
                        String(v)
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
