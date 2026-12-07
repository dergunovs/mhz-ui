import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { MODEL_VALUE, MIN, MAX } from './constants';

import { UiRange } from '@/components';

const meta = preview.meta({
  component: UiRange,
  args: {
    modelValue: MODEL_VALUE,
    min: MIN,
    max: MAX,
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiRange },
    setup: () => ({ args, updateArgs }),

    template: html` <UiRange v-bind="args" @update:modelValue="update" /> `,

    methods: {
      update(value: [number, number]) {
        updateArgs({ modelValue: [...value] });
      },
    },
  }),
});
