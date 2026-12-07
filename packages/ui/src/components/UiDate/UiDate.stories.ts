import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { DEFAULT_LANG, DEFAULT_MODEL_VALUE, DEFAULT_PLACEHOLDER, IS_DISABLED } from './constants';

import { UiDate } from '@/components';

const meta = preview.meta({
  component: UiDate,
  args: {
    modelValue: DEFAULT_MODEL_VALUE,
    placeholder: DEFAULT_PLACEHOLDER,
    isDisabled: IS_DISABLED,
    lang: DEFAULT_LANG,
  },
  argTypes: {
    lang: {
      options: ['en', 'ru'],
    },
  },
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiDate },
    setup: () => ({ args, updateArgs }),

    template: html` <UiDate v-bind="args" @update:modelValue="updateArgs({ modelValue: $event })" />`,
  }),
});
