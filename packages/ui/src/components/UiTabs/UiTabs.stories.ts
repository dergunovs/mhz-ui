import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { TABS } from './constants';

import { UiTabs } from '@/components';

const meta = preview.meta({
  component: UiTabs,
  args: {
    tabs: TABS,
    modelValue: TABS[0].value,
  },
  argTypes: {},
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiTabs },
    setup: () => ({ args, updateArgs }),

    template: html` <UiTabs v-bind="args" @update:modelValue="update" />`,

    methods: {
      update(value: string) {
        updateArgs({ modelValue: value });
      },
    },
  }),
});
