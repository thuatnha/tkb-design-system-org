import React from 'react';
import { EventOverviewPage } from './EventOverviewPage';

export default {
  title: 'Pages/EventOverviewPage',
  component: EventOverviewPage,
  tags: ['autodocs'],
  argTypes: {
    language: {
      control: 'select',
      options: ['Vie', 'Eng'],
    },
  },
};

const Template = (args) => (
  <div className="bg-slate-950 min-h-screen text-slate-100 flex flex-col">
    <EventOverviewPage {...args} />
  </div>
);

export const Default = {
  render: Template,
  args: {
    language: 'Vie',
  },
};

export const English = {
  render: Template,
  args: {
    language: 'Eng',
  },
};
