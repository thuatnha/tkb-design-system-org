import React from 'react';
import { StatCard } from './StatCard';

export default {
  title: 'Components/StatCard',
  component: StatCard,
  parameters: {
    backgrounds: { default: 'dark', values: [{ name: 'dark', value: '#09090B' }] },
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    value: { control: 'text' },
    clickable: { control: 'boolean' },
    onClick: { action: 'clicked' },
  },
};

export const Default = {
  args: {
    title: 'Vé đã bán',
    value: '22.235',
    clickable: false,
  },
};

export const Clickable = {
  args: {
    title: 'Tổng doanh thu',
    value: '400.228.000.000đ',
    clickable: true,
  },
};

export const AllVariants = {
  render: () => (
    <div className="flex flex-col gap-4 w-[300px]">
      <StatCard title="Tổng doanh thu" value="400.228.000.000đ" clickable />
      <StatCard title="Vé đã bán" value="22.235" />
      <StatCard title="Doanh thu từ voucher" value="228.000.000đ" />
      <StatCard title="Số voucher đã dùng" value="22.800" />
      <StatCard title="Tổng đơn hàng" value="2.235" />
    </div>
  ),
};
