import React from 'react';
import { RevenueChart } from './RevenueChart';

const SAMPLE_DATA = [
  { label: '20Th10', revenue: 60, tickets: 25 },
  { label: '21', revenue: 50, tickets: 35 },
  { label: '22', revenue: 45, tickets: 30 },
  { label: '23', revenue: 55, tickets: 25 },
  { label: '24', revenue: 65, tickets: 45 },
  { label: '25', revenue: 130, tickets: 95 },
  { label: '26', revenue: 140, tickets: 85 },
  { label: '27', revenue: 120, tickets: 70 },
  { label: '28', revenue: 100, tickets: 30 },
  { label: '29', revenue: 90, tickets: 55 },
  { label: '30Th10', revenue: 80, tickets: 32 },
];

export default {
  title: 'Components/RevenueChart',
  component: RevenueChart,
  parameters: {
    backgrounds: { default: 'dark', values: [{ name: 'dark', value: '#09090B' }] },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    language: { control: 'radio', options: ['Vie', 'Eng'] },
  },
};

export const Vietnamese = {
  args: {
    data: SAMPLE_DATA,
    language: 'Vie',
  },
};

export const English = {
  args: {
    data: SAMPLE_DATA,
    language: 'Eng',
  },
};

export const FewDataPoints = {
  args: {
    data: SAMPLE_DATA.slice(0, 4),
    language: 'Vie',
  },
};
