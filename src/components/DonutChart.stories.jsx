import React from 'react';
import { DonutChart } from './DonutChart';

export default {
  title: 'Components/DonutChart',
  component: DonutChart,
  parameters: {
    backgrounds: { default: 'dark', values: [{ name: 'dark', value: '#09090B' }] },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    percentage: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    size: { control: { type: 'range', min: 40, max: 200, step: 4 } },
    strokeWidth: { control: { type: 'range', min: 4, max: 20, step: 1 } },
    trackColor: { control: 'color' },
    remainderColor: { control: 'color' },
    backgroundColor: { control: 'color' },
    textColor: { control: 'color' },
  },
};

export const Default = {
  args: {
    percentage: 78,
  },
};

export const HighPercentage = {
  args: {
    percentage: 87,
  },
};

export const LowPercentage = {
  args: {
    percentage: 32,
  },
};

export const AllVariants = {
  render: () => (
    <div className="flex gap-8 items-center">
      <div className="flex flex-col items-center gap-2">
        <DonutChart percentage={25} />
        <span className="text-white text-xs">25%</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <DonutChart percentage={50} />
        <span className="text-white text-xs">50%</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <DonutChart percentage={78} />
        <span className="text-white text-xs">78%</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <DonutChart percentage={87} />
        <span className="text-white text-xs">87%</span>
      </div>
      <div className="flex flex-col items-center gap-2">
        <DonutChart percentage={100} />
        <span className="text-white text-xs">100%</span>
      </div>
    </div>
  ),
};

export const CustomSize = {
  args: {
    percentage: 65,
    size: 140,
    strokeWidth: 14,
  },
};
