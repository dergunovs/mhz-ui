import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { LABELS, DATASETS, TITLE, TYPE } from './constants';

import { UiChart } from '@/components';

const meta = preview.meta({
  component: UiChart,
  args: {
    labels: LABELS,
    datasets: DATASETS,
    title: TITLE,
    type: TYPE,
  },
  argTypes: {
    type: {
      options: ['Bar', 'Pie', 'Line'],
    },
  },
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiChart },
    setup: () => ({ args }),

    template: html` <UiChart v-bind="args" />`,
  }),
});
