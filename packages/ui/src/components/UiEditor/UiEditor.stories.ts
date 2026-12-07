import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { MODEL_VALUE } from './constants';

import { UiEditor } from '@/components';

const meta = preview.meta({
  component: UiEditor,
  args: {
    modelValue: MODEL_VALUE,
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiEditor },
    setup: () => ({ args }),

    template: html` <UiEditor v-bind="args" />`,
  }),
});
