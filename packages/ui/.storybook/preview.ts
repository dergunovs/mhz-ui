import { definePreview } from '@storybook/vue3-vite';
import { StoryContext } from '@storybook/vue3';
import { useArgs } from 'storybook/preview-api';
import { withThemeByClassName } from '@storybook/addon-themes';
import { PartialStoryFn } from 'storybook/internal/types';

import '@/assets/styles/main.scss';
import addonDocs from '@storybook/addon-docs';

declare const window: Window & typeof globalThis & { IS_STORYBOOK: boolean };

window['IS_STORYBOOK'] = true;

export default definePreview({
  parameters: { controls: { disableSaveFromUI: true } },
  decorators: [
    withThemeByClassName({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
    }),
    (story: PartialStoryFn, context: StoryContext) => {
      const [args, updateArgs] = useArgs();

      return story({ ...context, updateArgs, args });
    },
  ],
  addons: [addonDocs()],
});
