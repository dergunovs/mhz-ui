<template>
  <div :class="$style.chart">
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
import { computed } from 'vue';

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
} from 'chart.js';

interface IDataset {
  data: number[];
  label?: string;
  borderColor?: string;
  backgroundColor?: string;
}

interface IProps {
  labels: string[];
  datasets: IDataset[];
  title?: string;
  type?: 'Bar' | 'Pie' | 'Line';
  isShowLegend?: boolean;
  aspectRatio?: number;
  isHorizontal?: boolean;
}

const props = withDefaults(defineProps<IProps>(), {
  type: 'Bar',
  title: '',
  aspectRatio: 5 / 3,
});

const chartComponent = computed(() => {
  if (props.type === 'Pie') return Pie;

  return props.type === 'Line' ? Line : Bar;
});

const isShowLegendComputed = computed(() => props.isShowLegend);
const isHorizontalComputed = computed(() => props.isHorizontal);
const tickAlign = computed(() => (props.type === 'Line' ? ('inner' as const) : ('center' as const)));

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
  Legend
);

Chart.defaults.font.family = 'base';
Chart.defaults.borderColor = '#ddd';
Chart.defaults.color = '#888';
Chart.defaults.elements.point.radius = 4;
Chart.defaults.elements.point.hoverRadius = 5;
Chart.defaults.elements.line.borderWidth = 3.2;
Chart.defaults.elements.line.tension = 0.3;

const chartData = {
  labels: [...props.labels],
  datasets: [...props.datasets],
};

const chartOptions = {
  animation: false,
  responsive: true,
  indexAxis: isHorizontalComputed.value ? ('y' as const) : ('x' as const),
  aspectRatio: props.aspectRatio,
  ticks: { precision: 0 },
  scales: {
    x: { ticks: { maxRotation: 0, minRotation: 0, align: tickAlign.value, autoSkipPadding: 30 } },
    y: { beginAtZero: true },
  },
  plugins: {
    legend: { display: isShowLegendComputed.value, position: 'bottom' as const, align: 'start' as const },
  },
};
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
