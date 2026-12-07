import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { FIRST_SLOT, SECOND_SLOT } from './constants';

import { UiFlex } from '@/components';

const meta = preview.meta({
  component: UiFlex,
  args: {},
  argTypes: {
    align: {
      options: ['normal', 'stretch', 'center', 'flex-start', 'flex-end'],
    },
    justify: {
      options: [
        'normal',
        'stretch',
        'center',
        'flex-start',
        'flex-end',
        'space-between',
        'space-around',
        'space-evenly',
      ],
    },
  },
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiFlex },
    setup: () => ({ args, FIRST_SLOT, SECOND_SLOT }),

    template: html` <UiFlex v-bind="args">
      <div>{{FIRST_SLOT}}</div>
      <div>{{SECOND_SLOT}}</div>
    </UiFlex>`,
  }),
});
