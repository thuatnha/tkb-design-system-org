import React from 'react';
import { MetricsCarousel } from './MetricsCarousel';

const SAMPLE_METRICS = [
  { id: 'total_revenue', title: 'Tổng doanh thu', value: '400.228.000.000đ', clickable: true },
  { id: 'tickets_sold', title: 'Vé đã bán', value: '22.235', clickable: false },
  { id: 'voucher_revenue', title: 'Doanh thu từ voucher', value: '228.000.000đ', clickable: false },
  { id: 'voucher_used', title: 'Số voucher đã dùng', value: '22.800', clickable: false },
  { id: 'total_orders', title: 'Tổng đơn hàng', value: '2.235', clickable: false },
];

export default {
  title: 'Components/MetricsCarousel',
  component: MetricsCarousel,
  parameters: {
    backgrounds: { default: 'dark', values: [{ name: 'dark', value: '#09090B' }] },
    layout: 'padded',
  },
  tags: ['autodocs'],
};

export const Default = {
  args: {
    metrics: SAMPLE_METRICS,
  },
};

export const FewItems = {
  args: {
    metrics: SAMPLE_METRICS.slice(0, 2),
  },
};
