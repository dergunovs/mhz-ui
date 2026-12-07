import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { LINKS } from './constants';

import { UiBreadcrumbs } from '@/components';

const meta = preview.meta({
  component: UiBreadcrumbs,
  args: {
    links: LINKS,
  },
  argTypes: {
    color: {
      options: ['default', 'white'],
    },
  },
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiBreadcrumbs },
    setup: () => ({ args }),

    template: html` <UiBreadcrumbs v-bind="args" />`,
  }),
});
