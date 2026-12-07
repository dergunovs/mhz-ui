import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { MODEL_VALUE, IS_SUCCESS, RESULTS, SEARCH_SCHEME } from './constants';

import { UiSearch } from '@/components';

const meta = preview.meta({
  component: UiSearch,
  args: {
    modelValue: MODEL_VALUE,
    isSuccess: IS_SUCCESS,
    results: RESULTS,
    searchScheme: SEARCH_SCHEME,
  },
  argTypes: {
    lang: {
      options: ['en', 'ru'],
    },
  },
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiSearch },
    setup: () => ({ args, updateArgs }),

    template: html` <UiSearch v-bind="args" @update:modelValue="update" />`,

    methods: {
      update(value: string) {
        updateArgs({ modelValue: value });
      },
    },
  }),
});
