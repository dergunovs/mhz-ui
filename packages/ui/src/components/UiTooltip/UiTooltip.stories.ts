import { ref } from 'vue';

import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { DEFAULT_POSITION, DEFAULT_SLOT } from './constants';

import { UiTooltip } from '@/components';

const meta = preview.meta({
  component: UiTooltip,
  args: {
    modelValue: false,
    target: null,
    position: DEFAULT_POSITION,
  },
  argTypes: {
    position: {
      options: ['top', 'bottom'],
    },
    target: {
      control: false,
      table: {
        disable: true,
      },
    },
  },
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiTooltip },
    setup: () => {
      const targetRef = ref<HTMLElement | null>(null);

      function update(isValue: boolean) {
        updateArgs({ modelValue: isValue });
      }

      return { args, targetRef, update, DEFAULT_SLOT };
    },

    template: html`
      <div>
        <button ref="targetRef" type="button" @mouseenter="update(true)" @mouseleave="update(false)">Hover me</button>

        <UiTooltip v-bind="args" :target="targetRef" @update:modelValue="update">{{ DEFAULT_SLOT }}</UiTooltip>
      </div>
    `,
  }),
});
