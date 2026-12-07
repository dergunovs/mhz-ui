import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { IS_MODEL_VALUE, IS_CONFIRM } from './constants';

import { UiModal, UiButton } from '@/components';

const meta = preview.meta({
  component: UiModal,
  args: {
    modelValue: IS_MODEL_VALUE,
    isConfirm: IS_CONFIRM,
  },
  argTypes: {
    lang: {
      options: ['en', 'ru'],
    },
  },
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiModal, UiButton },
    setup: () => ({ args }),

    template: html`<div>
      <UiButton @click="update">Show modal</UiButton>
      <UiModal v-bind="args" @update:modelValue="update">Text inside</UiModal>
    </div>`,

    methods: {
      update(isValue: boolean) {
        updateArgs({ modelValue: isValue });
      },
    },
  }),
});
