import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { UiClose } from '@/components';

const meta = preview.meta({
  component: UiClose,
  args: {},
  argTypes: {},
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiClose },
    setup: () => ({ args }),

    template: html` <UiClose v-bind="args">{{DEFAULT_SLOT}}</UiClose>`,
  }),
});
