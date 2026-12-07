import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { TITLE, IS_MODEL_VALUE } from './constants';

import { UiSpoiler } from '@/components';

const meta = preview.meta({
  component: UiSpoiler,
  args: {
    title: TITLE,
    modelValue: IS_MODEL_VALUE,
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiSpoiler },
    setup: () => ({ args, updateArgs }),

    template: html` <UiSpoiler v-bind="args" @update:modelValue="update">Inner Content</UiSpoiler>`,

    methods: {
      update(isValue: boolean) {
        updateArgs({ modelValue: isValue });
      },
    },
  }),
});
