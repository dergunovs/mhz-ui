import { ref } from 'vue';
import { html } from 'mhz-helpers';

import preview from '../../../.storybook/preview';

import { EVENTS, LANG } from './constants';
import { ICalendarEvent } from './interface';

import { UiCalendar, UiModal } from '@/components';

const meta = preview.meta({
  component: UiCalendar,
  args: {
    events: EVENTS,
    lang: LANG,
  },
  argTypes: {
    lang: {
      options: ['en', 'ru'],
    },
  },
});

export const Primary = meta.story({
  render: (args) => ({
    components: { UiCalendar, UiModal },
    setup: () => {
      const isShowModal = ref(false);
      const eventContent = ref();

      function handleEventClick(event: ICalendarEvent<object>) {
        eventContent.value = event.content;
        isShowModal.value = !isShowModal.value;
      }

      return { args, isShowModal, handleEventClick, eventContent };
    },

    template: html` <UiCalendar v-bind="args" @eventClick="handleEventClick" />
      <UiModal v-model="isShowModal">{{eventContent}}</UiModal>`,
  }),
});
