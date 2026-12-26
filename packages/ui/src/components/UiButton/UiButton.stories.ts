import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { DEFAULT_SLOT } from './constants';
import IconTest from './icons/test.svg?component';

import { UiButton } from '@/components';

const meta = preview.meta({
  component: UiButton,
  args: {},
  argTypes: {
    layout: {
      options: ['primary', 'secondary', 'plain', 'accent', 'gradient', 'cta'],
    },
    type: {
      options: ['submit', 'button'],
    },
  },
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiButton },
    setup: () => ({ args, DEFAULT_SLOT }),

    template: html` <UiButton v-bind="args">{{DEFAULT_SLOT}}</UiButton>`,
  }),
});

export const Icon = meta.story({
  render: (args) => ({
    components: { UiButton },
    setup: () => ({ args, DEFAULT_SLOT, IconTest }),

    template: html` <UiButton v-bind="args" :icon="IconTest">{{DEFAULT_SLOT}}</UiButton>`,
  }),
});

export const Cta = meta.story({
  args: {
    layout: 'cta',
    isLargeFont: true,
    isTall: true,
  },
  render: (args) => ({
    components: { UiButton },
    setup: () => ({ args, DEFAULT_SLOT }),

    template: html` <UiButton v-bind="args">{{DEFAULT_SLOT}}</UiButton>`,
  }),
});
