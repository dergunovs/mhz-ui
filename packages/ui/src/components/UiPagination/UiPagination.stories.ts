import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { PAGE, TOTAL } from './constants';

import { UiPagination } from '@/components';

const meta = preview.meta({
  component: UiPagination,
  args: {
    page: PAGE,
    total: TOTAL,
  },
  argTypes: {
    lang: {
      options: ['en', 'ru'],
    },
  },
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiPagination },
    setup: () => ({ args }),

    template: html` <UiPagination v-bind="args" />`,
  }),
});
