import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { MODEL_VALUE, IS_FILTER, OPTIONS_OBJECTS } from './constants';

import { UiSelect } from '@/components';

const meta = preview.meta({
  component: UiSelect,
  args: {
    modelValue: MODEL_VALUE,
    options: OPTIONS_OBJECTS,
    isFilter: IS_FILTER,
  },
  argTypes: {
    lang: {
      options: ['en', 'ru'],
    },
  },
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiSelect },
    setup: () => ({ args, updateArgs }),

    template: html` <UiSelect v-bind="args" @update:modelValue="update" />`,

    methods: {
      update(option: string) {
        updateArgs({ modelValue: option });
      },
    },
  }),
});

export const Filter = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiSelect },
    setup: () => ({ args, updateArgs }),

    template: html` <UiSelect v-bind="args" @update:modelValue="update" isFilter />`,

    methods: {
      update(option: string) {
        updateArgs({ modelValue: option });
      },
    },
  }),
});
