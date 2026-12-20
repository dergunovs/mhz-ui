<template>
  <div :class="$style.chart" :style="chartStyle">
    <div v-if="props.title" :class="$style.title" data-test="ui-chart-title">{{ props.title }}</div>

    <component
      :is="chartComponent"
      :options="chartOptions"
      :data="chartData"
      :data-type="props.type"
      data-test="ui-chart"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, CSSProperties } from 'vue';

import { Bar, Pie, Line } from 'vue-chartjs';
import {
  Chart,
  Title,
  Tooltip,
  BarElement,
  CategoryScale,
  LinearScale,
  Colors,
  ArcElement,
  LineElement,
  PointElement,
  Legend,
  Filler,
} from 'chart.js';
import { color } from 'chart.js/helpers';

import { COLORS } from './constants';
import { IDataset, TChartType, TLegendPosition } from './interface';

interface IProps {
  labels: string[];
  datasets: IDataset[];
  title?: string;
  type?: TChartType;
  isShowLegend?: boolean;
  aspectRatio?: number;
  isHorizontal?: boolean;
  height?: number;
  colors?: string[];
  backgroundColor?: string | string[];
  borderColor?: string | string[];
  fillOpacity?: number;
  pieBorderColor?: string;
  pieBorderWidth?: number;
  barThickness?: number;
  maxBarThickness?: number;
  barPercentage?: number;
  categoryPercentage?: number;
  borderRadius?: number;
  lineWidth?: number;
  pointRadius?: number;
  tension?: number;
  isDisableGrid?: boolean;
  isStacked?: boolean;
  legendPosition?: TLegendPosition;
  isDisableTooltip?: boolean;
}

const props = withDefaults(defineProps<IProps>(), {
  type: 'Bar',
  title: '',
  aspectRatio: 5 / 3,
  height: undefined,
  colors: () => [...COLORS],
  backgroundColor: undefined,
  borderColor: undefined,
  fillOpacity: 0,
  pieBorderColor: undefined,
  pieBorderWidth: 2,
  barThickness: undefined,
  maxBarThickness: undefined,
  barPercentage: 0.9,
  categoryPercentage: 0.8,
  borderRadius: 0,
  lineWidth: 3.2,
  pointRadius: 4,
  tension: 0.3,
  legendPosition: 'bottom',
});

Chart.register(
  Title,
  Tooltip,
  BarElement,
  CategoryScale,
  LinearScale,
  Colors,
  ArcElement,
  LineElement,
  PointElement,
  Legend,
  Filler
);

const chartComponent = computed(() => {
  if (props.type === 'Pie') return Pie;

  return props.type === 'Line' ? Line : Bar;
});

const tickAlign = computed(() => (props.type === 'Line' ? ('inner' as const) : ('center' as const)));

const chartStyle = computed<CSSProperties | undefined>(() =>
  props.height ? { height: `${props.height}px` } : undefined
);

const chartData = computed(() => ({
  labels: [...props.labels],
  datasets: props.datasets.map((dataset, index) => resolveDataset(dataset, index)),
}));

const chartOptions = computed(() => ({
  animation: false,
  responsive: true,
  indexAxis: props.isHorizontal ? ('y' as const) : ('x' as const),
  maintainAspectRatio: !props.height,
  aspectRatio: props.aspectRatio,
  font: { family: 'base' },
  color: '#888',
  borderColor: '#ddd',
  ticks: { precision: 0 },
  scales: {
    x: {
      stacked: props.isStacked,
      grid: { display: !props.isDisableGrid },
      ticks: { maxRotation: 0, minRotation: 0, align: tickAlign.value, autoSkipPadding: 30 },
    },
    y: { stacked: props.isStacked, beginAtZero: true, grid: { display: !props.isDisableGrid } },
  },
  plugins: {
    legend: { display: props.isShowLegend, position: props.legendPosition, align: 'start' as const },
    tooltip: { enabled: !props.isDisableTooltip },
  },
  datasets: {
    bar: {
      barThickness: props.barThickness,
      maxBarThickness: props.maxBarThickness,
      barPercentage: props.barPercentage,
      categoryPercentage: props.categoryPercentage,
      borderRadius: props.borderRadius,
    },
    line: {
      borderWidth: props.lineWidth,
      tension: props.tension,
      fill: props.fillOpacity > 0,
      pointRadius: props.pointRadius,
      pointHoverRadius: props.pointRadius + 1,
    },
  },
}));

function pickColor(value: string | string[] | undefined, index: number): string | undefined {
  return Array.isArray(value) ? value[index % value.length] : value;
}

function withAlpha(value: string, alpha: number): string {
  return alpha ? (color(value)?.alpha(alpha).rgbString() ?? value) : value;
}

function resolveDataset(dataset: IDataset, index: number): IDataset {
  const paletteColor = pickColor(props.colors, index);
  const background = pickColor(props.backgroundColor, index) ?? dataset.backgroundColor ?? paletteColor;
  const border = pickColor(props.borderColor, index) ?? dataset.borderColor ?? paletteColor;
  const isPieBordered = props.type === 'Pie' && !!props.pieBorderColor;
  const fillAlpha = props.type === 'Line' ? props.fillOpacity : 0;

  return {
    ...dataset,
    backgroundColor: background ? withAlpha(background, fillAlpha) : undefined,
    borderColor: isPieBordered ? props.pieBorderColor : border,
    borderWidth: isPieBordered ? props.pieBorderWidth : dataset.borderWidth,
  };
}
</script>

<style module lang="scss">
.chart {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
}

.title {
  font-size: 1.5rem;
}

:global(.dark) {
  .title {
    color: var(--color-white);
  }
}
</style>
