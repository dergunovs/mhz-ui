export interface IDataset {
  data: number[];
  label?: string;
  borderColor?: string;
  backgroundColor?: string;
  borderWidth?: number;
}

export type TChartType = 'Bar' | 'Pie' | 'Line';
export type TLegendPosition = 'top' | 'bottom' | 'left' | 'right';
