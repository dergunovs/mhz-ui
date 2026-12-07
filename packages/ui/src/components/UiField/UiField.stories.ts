import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { ERROR, LABEL } from './constants';

import { UiField, UiInput } from '@/components';

const meta = preview.meta({
  component: UiField,
  args: {
    label: LABEL,
    error: ERROR,
    isRequired: true,
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiField, UiInput },
    setup: () => ({ args }),

    template: html` <UiField v-bind="args">
      <UiInput modelValue="Text" />
    </UiField>`,
  }),
});
