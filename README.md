# DataViz Studio

Convierte archivos CSV en gráficos interactivos, directo en el navegador. Sin cuentas, sin servidores: todo el procesamiento es local.

## Funcionalidades

- **Carga de CSV/TSV** por drag & drop o selector de archivos, con detección automática de delimitador y columnas numéricas
- **5 tipos de gráfico**: barras, líneas, área, torta (con agrupación "Otros") y dispersión (eje X numérico)
- **Vista previa de datos** en tabla con formato numérico localizado (es-CL)
- **Exportación PNG** en alta resolución (2x)
- **3 datasets de ejemplo** para probar al instante
- **Muestreo automático** a 150 puntos para datasets grandes
- **100% privado**: ningún dato sale del navegador

## Stack

React + TypeScript + Vite · Tailwind CSS + shadcn/ui · Recharts · PapaParse · html-to-image

## Desarrollo

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción → dist/
```

## Estructura

```
src/
├── lib/          Parsing CSV, transformación de datos, exportación, samples
├── sections/     TopBar, UploadZone, ConfigPanel, ChartPanel, DataTable
├── types/        Tipos compartidos
└── App.tsx       Composición y estado global
```
