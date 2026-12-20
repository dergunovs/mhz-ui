import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { VueWrapper, enableAutoUnmount } from '@vue/test-utils';
import { dataTest } from 'mhz-helpers';

import { LABELS, DATASETS, PLAIN_DATASETS, TITLE, COLORS } from './constants';
import UiChart from './UiChart.vue';
import { IDataset } from './interface';

import { wrapperFactory } from '@/test';

interface IOptions {
  maintainAspectRatio: boolean;
  aspectRatio: number;
  indexAxis: string;
  scales: {
    x: { stacked: boolean; grid: { display: boolean } };
    y: { stacked: boolean; beginAtZero: boolean; grid: { display: boolean } };
  };
  plugins: { legend: { display: boolean; position: string }; tooltip: { enabled: boolean } };
  datasets: {
    bar: {
      barThickness?: number;
      maxBarThickness?: number;
      barPercentage: number;
      categoryPercentage: number;
      borderRadius: number;
    };
    line: { borderWidth: number; tension: number; fill: boolean; pointRadius: number };
  };
}

interface IChartWrapper {
  props: () => { [key: string]: unknown };
}

const chart = dataTest('ui-chart');
const chartTitle = dataTest('ui-chart-title');

function getChartProps(wrapper: VueWrapper): { [key: string]: unknown } {
  return (wrapper.findComponent(chart) as unknown as IChartWrapper).props();
}

function getOptions(wrapper: VueWrapper): IOptions {
  return getChartProps(wrapper).options as unknown as IOptions;
}

function getDatasets(wrapper: VueWrapper): IDataset[] {
  return (getChartProps(wrapper).data as unknown as { datasets: IDataset[] }).datasets;
}

enableAutoUnmount(afterEach);

describe('UiChart', async () => {
  let wrapper: VueWrapper<InstanceType<typeof UiChart>>;

  beforeEach(() => {
    wrapper = wrapperFactory(UiChart, {
      labels: LABELS,
      datasets: DATASETS,
      title: TITLE,
    });
  });

  it('exists', async () => {
    expect(wrapper.findComponent(UiChart)).toBeTruthy();
  });

  it('matches snapshot', async () => {
    expect(wrapper.html()).toMatchSnapshot();
  });

  it('shows title', async () => {
    expect(wrapper.find(chartTitle).text()).toBe(TITLE);
  });

  it('renders different chart types correctly', async () => {
    expect(wrapper.find(chart).attributes('data-type')).toBe('Bar');

    await wrapper.setProps({ type: 'Pie' });
    expect(wrapper.find(chart).attributes('data-type')).toBe('Pie');

    await wrapper.setProps({ type: 'Line' });
    expect(wrapper.find(chart).attributes('data-type')).toBe('Line');
  });

  it('hides title when not provided', async () => {
    await wrapper.setProps({ title: '' });

    expect(wrapper.find(chartTitle).exists()).toBe(false);
  });

  it('shows legend when isShowLegend is true', async () => {
    await wrapper.setProps({ isShowLegend: true });

    expect(getOptions(wrapper).plugins.legend.display).toBe(true);
  });

  describe('colors', () => {
    it('applies palette colors to datasets without own colors', async () => {
      await wrapper.setProps({ datasets: PLAIN_DATASETS, colors: COLORS });

      expect(getDatasets(wrapper)[0].backgroundColor).toBe(COLORS[0]);
      expect(getDatasets(wrapper)[1].borderColor).toBe(COLORS[1]);
    });

    it('keeps colors defined in dataset', async () => {
      await wrapper.setProps({ colors: ['#ffffff'] });

      expect(getDatasets(wrapper)[0].backgroundColor).toBe(DATASETS[0].backgroundColor);
    });

    it('overrides dataset colors with backgroundColor and borderColor', async () => {
      await wrapper.setProps({ backgroundColor: '#123456', borderColor: '#654321' });

      expect(getDatasets(wrapper)[0].backgroundColor).toBe('#123456');
      expect(getDatasets(wrapper)[1].borderColor).toBe('#654321');
    });

    it('repeats palette colors when there are more datasets than colors', async () => {
      await wrapper.setProps({ datasets: PLAIN_DATASETS, colors: ['#111111', '#222222'] });

      expect(getDatasets(wrapper)[2].backgroundColor).toBe('#111111');
      expect(getDatasets(wrapper)[3].backgroundColor).toBe('#222222');
    });

    it('applies alpha fill for line chart', async () => {
      await wrapper.setProps({ type: 'Line', datasets: PLAIN_DATASETS, fillOpacity: 0.5 });

      expect(getDatasets(wrapper)[0].backgroundColor).toBe('rgba(0, 206, 209, 0.5)');
      expect(getOptions(wrapper).datasets.line.fill).toBe(true);
    });

    it('applies border for pie chart', async () => {
      await wrapper.setProps({ type: 'Pie', pieBorderColor: '#ffffff', pieBorderWidth: 4 });

      expect(getDatasets(wrapper)[0].borderColor).toBe('#ffffff');
      expect(getDatasets(wrapper)[0].borderWidth).toBe(4);
    });
  });

  describe('sizes', () => {
    it('passes bar thickness options', async () => {
      await wrapper.setProps({ barThickness: 12, maxBarThickness: 24 });

      expect(getOptions(wrapper).datasets.bar.barThickness).toBe(12);
      expect(getOptions(wrapper).datasets.bar.maxBarThickness).toBe(24);
    });

    it('passes bar percentage and border radius', async () => {
      await wrapper.setProps({ barPercentage: 0.5, categoryPercentage: 0.6, borderRadius: 8 });

      expect(getOptions(wrapper).datasets.bar.barPercentage).toBeCloseTo(0.5);
      expect(getOptions(wrapper).datasets.bar.categoryPercentage).toBeCloseTo(0.6);
      expect(getOptions(wrapper).datasets.bar.borderRadius).toBe(8);
    });

    it('passes line styles', async () => {
      await wrapper.setProps({ type: 'Line', lineWidth: 1, pointRadius: 2, tension: 0 });

      expect(getOptions(wrapper).datasets.line.borderWidth).toBe(1);
      expect(getOptions(wrapper).datasets.line.pointRadius).toBe(2);
      expect(getOptions(wrapper).datasets.line.tension).toBe(0);
    });

    it('applies fixed height and disables aspect ratio', async () => {
      await wrapper.setProps({ height: 240 });

      expect(wrapper.attributes('style')).toContain('height: 240px');
      expect(getOptions(wrapper).maintainAspectRatio).toBe(false);
    });
  });

  describe('axes and plugins', () => {
    it('shows grid by default', async () => {
      expect(getOptions(wrapper).scales.x.grid.display).toBe(true);
    });

    it('hides grid when isDisableGrid is true', async () => {
      await wrapper.setProps({ isDisableGrid: true });

      expect(getOptions(wrapper).scales.y.grid.display).toBe(false);
    });

    it('enables stacked scales', async () => {
      await wrapper.setProps({ isStacked: true });

      expect(getOptions(wrapper).scales.x.stacked).toBe(true);
      expect(getOptions(wrapper).scales.y.stacked).toBe(true);
    });

    it('sets legend position', async () => {
      await wrapper.setProps({ legendPosition: 'right' });

      expect(getOptions(wrapper).plugins.legend.position).toBe('right');
    });

    it('disables tooltip when isDisableTooltip is true', async () => {
      await wrapper.setProps({ isDisableTooltip: true });

      expect(getOptions(wrapper).plugins.tooltip.enabled).toBe(false);
    });

    it('switches to horizontal axis', async () => {
      await wrapper.setProps({ isHorizontal: true });

      expect(getOptions(wrapper).indexAxis).toBe('y');
    });
  });
});
