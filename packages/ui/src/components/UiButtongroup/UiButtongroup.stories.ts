import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { isTall, modelValue, options, title, isInput, isScrollable } from './constants';

import { UiButtongroup } from '@/components';

const meta = preview.meta({
  component: UiButtongroup,
  args: {
    isTall,
    modelValue,
    options,
    title,
    isInput,
    isScrollable,
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiButtongroup },
    setup: () => ({ args, updateArgs }),

    template: html` <UiButtongroup v-bind="args" @update:modelValue="update" />`,

    methods: {
      update(value: number) {
        updateArgs({ modelValue: value });
      },
    },
  }),
});
