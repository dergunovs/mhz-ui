import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { MODEL_VALUE } from './constants';

import { UiInput } from '@/components';

const meta = preview.meta({
  component: UiInput,
  args: {
    modelValue: MODEL_VALUE,
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiInput },
    setup: () => ({ args }),

    template: html` <UiInput v-bind="args" />`,
  }),
});
