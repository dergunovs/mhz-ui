import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { LABELS, PLAIN_DATASETS, TITLE, TYPE, COLORS } from './constants';

import { UiChart } from '@/components';

const meta = preview.meta({
  component: UiChart,
  args: {
    labels: LABELS,
    datasets: PLAIN_DATASETS,
    title: TITLE,
    type: TYPE,
    colors: COLORS,
    isShowLegend: true,
    legendPosition: 'bottom',
    fillOpacity: 0.2,
    isDisableGrid: false,
    isDisableTooltip: false,
    isStacked: false,
  },
  argTypes: {
    type: { options: ['Bar', 'Pie', 'Line'], control: 'select' },
    legendPosition: { options: ['top', 'bottom', 'left', 'right'], control: 'select' },
    datasets: { control: 'object' },
    colors: { control: 'object' },
    backgroundColor: { control: 'text' },
    borderColor: { control: 'text' },
    pieBorderColor: { control: 'text' },
    aspectRatio: { control: 'number' },
    height: { control: 'number' },
    barThickness: { control: 'number' },
    maxBarThickness: { control: 'number' },
    pieBorderWidth: { control: { type: 'range', min: 0, max: 8, step: 1 } },
    barPercentage: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    categoryPercentage: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    borderRadius: { control: { type: 'range', min: 0, max: 20, step: 1 } },
    lineWidth: { control: { type: 'range', min: 0, max: 10, step: 0.2 } },
    pointRadius: { control: { type: 'range', min: 0, max: 10, step: 1 } },
    tension: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
    fillOpacity: { control: { type: 'range', min: 0, max: 1, step: 0.05 } },
  },
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiChart },
    setup: () => ({ args }),

    template: html` <UiChart v-bind="args" />`,
  }),
});
