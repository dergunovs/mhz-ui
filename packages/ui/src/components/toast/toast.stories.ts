import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import ToastStory from '@/components/toast/ToastStory.vue';

const meta = preview.meta({
  component: ToastStory,
  args: {},
  argTypes: {},
});

export const Primary = meta.story({
  render: (args) => ({
    components: { ToastStory },
    setup: () => ({ args }),

    template: html` <ToastStory />`,
  }),
});
