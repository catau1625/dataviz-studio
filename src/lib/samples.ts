import type { SampleDataset } from '@/types';

export const SAMPLE_DATASETS: SampleDataset[] = [
  {
    id: 'ventas',
    name: 'Ventas mensuales',
    description: 'Ventas, gastos y clientes de una tienda durante un año',
    fileName: 'ventas-2025.csv',
    csv: `mes,ventas,gastos,clientes
Enero,4200,2100,132
Febrero,3850,1950,118
Marzo,5100,2400,165
Abril,4780,2280,149
Mayo,5600,2600,178
Junio,6200,2850,195
Julio,5940,2700,182
Agosto,6800,3100,210
Septiembre,7300,3300,226
Octubre,6950,3150,214
Noviembre,8200,3600,258
Diciembre,11400,4900,342`,
  },
  {
    id: 'temperaturas',
    name: 'Temperaturas de Chile',
    description: 'Temperatura media mensual en tres ciudades (°C)',
    fileName: 'temperaturas-chile.csv',
    csv: `mes,santiago,concepcion,punta_arenas
Enero,21.2,17.4,11.3
Febrero,20.5,16.9,10.8
Marzo,18.4,15.2,9.1
Abril,14.1,12.3,6.4
Mayo,10.6,10.1,4.2
Junio,8.1,8.6,2.1
Julio,7.5,8.1,1.8
Agosto,9.2,8.9,2.9
Septiembre,11.8,10.2,4.6
Octubre,14.6,12.1,6.8
Noviembre,17.6,14.3,8.9
Diciembre,20.1,16.5,10.6`,
  },
  {
    id: 'streaming',
    name: 'Plataformas de streaming',
    description: 'Suscriptores mundiales por plataforma (millones)',
    fileName: 'streaming-2025.csv',
    csv: `plataforma,suscriptores
Netflix,301
Amazon Prime Video,230
Disney+,159
Max,117
Paramount+,77
Apple TV+,45`,
  },
];
