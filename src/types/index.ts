export type ChartType = 'bar' | 'line' | 'area' | 'pie' | 'scatter';

export type CellValue = string | number | null;

export interface ParsedCsv {
  fileName: string;
  columns: string[];
  rows: Record<string, CellValue>[];
  numericColumns: string[];
  rowCount: number;
}

export interface ChartConfig {
  type: ChartType;
  xColumn: string;
  yColumns: string[];
}

export interface SampleDataset {
  id: string;
  name: string;
  description: string;
  fileName: string;
  csv: string;
}
