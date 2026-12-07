import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { DEFAULT_SLOT } from './constants';

import { UiChip } from '@/components';

const meta = preview.meta({
  component: UiChip,
  args: {},
  argTypes: {
    type: {
      options: ['default', 'success', 'error'],
    },
  },
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiChip },
    setup: () => ({ args, DEFAULT_SLOT }),

    template: html` <div style="display:flex"><UiChip v-bind="args">{{DEFAULT_SLOT}}</UiChip></div>`,
  }),
});
