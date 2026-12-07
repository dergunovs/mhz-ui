import { defineMain } from '@storybook/vue3-vite/node';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

function getAbsolutePath(packageName: string) {
  return dirname(fileURLToPath(import.meta.resolve(`${packageName}/package.json`)));
}

export default defineMain({
  framework: { name: getAbsolutePath('@storybook/vue3-vite'), options: {} },
  stories: ['../src/docs/*.mdx', '../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-themes'],
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
});
