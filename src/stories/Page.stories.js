import { Page } from './Page';

export default {
  title: 'Example/Page',
  component: Page,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    language: {
      control: { type: 'select' },
      options: ['Vie', 'Eng'],
    },
  },
};

export const Vietnamese = {
  args: {
    language: 'Vie',
  },
};

export const English = {
  args: {
    language: 'Eng',
  },
};
