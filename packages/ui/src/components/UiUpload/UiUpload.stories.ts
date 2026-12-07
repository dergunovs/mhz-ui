import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { LABEL } from './constants';

import { UiUpload } from '@/components';

const meta = preview.meta({
  component: UiUpload,
  args: {
    label: LABEL,
    files: [],
    file: undefined,
  },
  argTypes: {
    lang: {
      options: ['en', 'ru'],
    },
  },
});

export const Primary = meta.story({
  render: (args, { updateArgs }) => {
    let files: File[] = [];

    return {
      components: { UiUpload },
      setup: () => ({ args, updateArgs }),

      template: html` <UiUpload v-bind="args" @remove="remove($event)" @add="add($event)" /> `,

      methods: {
        remove(fileToRemove: File) {
          const newFiles = files.filter((fileExisting: File) => fileExisting.name !== fileToRemove.name);

          updateArgs({ files: [...newFiles] });
          files = [...newFiles];
        },

        add(fileToAdd: File) {
          updateArgs({ files: [...files, fileToAdd] });
          files = [...files, fileToAdd];
        },
      },
    };
  },
});

export const SingleFile = meta.story({
  render: (args, { updateArgs }) => ({
    components: { UiUpload },
    setup: () => ({ args, updateArgs }),

    template: html` <UiUpload v-bind="args" isSingle @remove="remove($event)" @add="add($event)" /> `,

    methods: {
      remove() {
        updateArgs({ file: undefined });
      },

      add(fileToAdd: File) {
        updateArgs({ file: fileToAdd });
      },
    },
  }),
});
