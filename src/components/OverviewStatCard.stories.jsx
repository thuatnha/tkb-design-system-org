import React from 'react';
import { OverviewStatCard } from './OverviewStatCard';

export default {
  title: 'Components/OverviewStatCard',
  component: OverviewStatCard,
  parameters: {
    backgrounds: { default: 'dark', values: [{ name: 'dark', value: '#09090B' }] },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    value: { control: 'text' },
    subLabel: { control: 'text' },
    percentage: { control: { type: 'range', min: 0, max: 100, step: 1 } },
  },
};

export const Revenue = {
  args: {
    title: 'Doanh thu',
    value: '500.000.000đ',
    subLabel: 'Tổng: 600.000.000đ',
    percentage: 78,
  },
};

export const TicketsSold = {
  args: {
    title: 'Số lượng vé đã bán',
    value: '1.235 vé',
    subLabel: 'Tổng: 2000 vé',
    percentage: 87,
  },
};

export const LowPercentage = {
  args: {
    title: 'Doanh thu',
    value: '120.000.000đ',
    subLabel: 'Tổng: 600.000.000đ',
    percentage: 20,
  },
};

/**
 * Bố cục 2 thẻ song song — chuẩn khung Tổng quan Figma
 */
export const TwoColumnLayout = {
  render: () => (
    <div className="flex flex-col gap-3 w-[900px]">
      <span className="text-white text-base font-semibold">Tổng quan</span>
      <div className="flex gap-[10px]">
        <OverviewStatCard
          title="Doanh thu"
          value="500.000.000đ"
          subLabel="Tổng: 600.000.000đ"
          percentage={78}
        />
        <OverviewStatCard
          title="Số lượng vé đã bán"
          value="1.235 vé"
          subLabel="Tổng: 2000 vé"
          percentage={87}
        />
      </div>
    </div>
  ),
};
