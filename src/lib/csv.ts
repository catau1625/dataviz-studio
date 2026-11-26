import Papa from 'papaparse';
import type { CellValue, ParsedCsv } from '@/types';

const NUMERIC_THRESHOLD = 0.8;

export function parseCsv(text: string, fileName: string): ParsedCsv {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('El archivo está vacío.');
  }

  const result = Papa.parse<Record<string, CellValue>>(trimmed, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim(),
  });

  const columns = (result.meta.fields ?? []).filter((c) => c && c.length > 0);
  const rows = result.data;

  if (columns.length < 2) {
    throw new Error('Se necesitan al menos 2 columnas para graficar.');
  }
  if (rows.length < 2) {
    throw new Error('Se necesitan al menos 2 filas de datos.');
  }

  const numericColumns = columns.filter((col) => {
    let numeric = 0;
    let total = 0;
    for (const row of rows) {
      const v = row[col];
      if (v === null || v === undefined || v === '') continue;
      total += 1;
      if (typeof v === 'number' && Number.isFinite(v)) numeric += 1;
    }
    return total > 0 && numeric / total >= NUMERIC_THRESHOLD;
  });

  if (numericColumns.length === 0) {
    throw new Error('No se encontraron columnas numéricas para graficar.');
  }

  return { fileName, columns, rows, numericColumns, rowCount: rows.length };
}

export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(new Error('No se pudo leer el archivo.'));
    reader.readAsText(file);
  });
}
