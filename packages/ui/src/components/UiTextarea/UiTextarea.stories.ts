import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { MODEL_VALUE } from './constants';

import { UiTextarea } from '@/components';

const meta = preview.meta({
  component: UiTextarea,
  args: {
    modelValue: MODEL_VALUE,
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiTextarea },
    setup: () => ({ args }),

    template: html` <UiTextarea v-bind="args" />`,
  }),
});
