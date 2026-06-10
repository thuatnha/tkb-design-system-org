import React from 'react';
import { SessionProgress } from './SessionProgress';

export default {
  title: 'Components/SessionProgress',
  component: SessionProgress,
  parameters: {
    backgrounds: { default: 'dark', values: [{ name: 'dark', value: '#09090B' }] },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    time: { control: 'text' },
    actual: { control: 'number' },
    max: { control: 'number' },
    language: { control: 'radio', options: ['Vie', 'Eng'] },
  },
};

export const HighRevenue = {
  args: {
    time: '20:00',
    actual: 28000000,
    max: 30000000,
    language: 'Vie',
  },
};

export const MediumRevenue = {
  args: {
    time: '16:00',
    actual: 18000000,
    max: 30000000,
    language: 'Vie',
  },
};

export const LowRevenue = {
  args: {
    time: '14:00',
    actual: 12000000,
    max: 30000000,
    language: 'Vie',
  },
};

export const English = {
  args: {
    time: '20:00',
    actual: 28000000,
    max: 30000000,
    language: 'Eng',
  },
};

export const AllVariants = {
  render: () => (
    <div className="flex flex-col gap-4 w-[360px]">
      <SessionProgress time="16:00" actual={28000000} max={30000000} language="Vie" />
      <SessionProgress time="20:00" actual={18000000} max={30000000} language="Vie" />
      <SessionProgress time="22:00" actual={12000000} max={30000000} language="Vie" />
    </div>
  ),
};
