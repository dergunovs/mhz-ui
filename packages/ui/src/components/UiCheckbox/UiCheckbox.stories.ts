import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { UiCheckbox } from '@/components';

const meta = preview.meta({
  component: UiCheckbox,
  args: {
    modelValue: true,
    label: 'Label',
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiCheckbox },
    setup: () => ({ args }),

    template: html` <UiCheckbox v-bind="args" /> `,
  }),
});
