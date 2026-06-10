import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { MetricsCarousel } from '../components/MetricsCarousel';
import { RevenueChart } from '../components/RevenueChart';
import { ShowingAccordion } from '../components/ShowingAccordion';
import { OverviewStatCard } from '../components/OverviewStatCard';

// ─────────────────────────────────────────
// Mock data chuẩn Figma
// ─────────────────────────────────────────
const MOCK_OVERVIEW = [
  { id: 'revenue', title: 'Doanh thu', value: '500.000.000đ', subLabel: 'Tổng: 600.000.000đ', percentage: 78 },
  { id: 'tickets', title: 'Số lượng vé đã bán', value: '1.235 vé', subLabel: 'Tổng: 2000 vé', percentage: 87 },
];

const MOCK_METRICS = [
  { id: 'total_revenue', title: 'Tổng doanh thu', value: '400.228.000.000đ', clickable: true },
  { id: 'tickets_sold', title: 'Vé đã bán', value: '22.235', clickable: false },
  { id: 'voucher_revenue', title: 'Doanh thu từ voucher', value: '228.000.000đ', clickable: false },
  { id: 'voucher_used', title: 'Số voucher đã dùng', value: '22.800', clickable: false },
  { id: 'total_orders', title: 'Tổng đơn hàng', value: '2.235', clickable: false },
];

const MOCK_CHART_DATA = [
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

const MOCK_SHOWINGS = [
  {
    id: 'day-28',
    dateNum: '28',
    dateLabel: 'Chủ Nhật',
    isWeekend: true,
    sessions: [
      { time: '16:00', actual: 28000000, max: 30000000 },
      { time: '20:00', actual: 28000000, max: 30000000 },
    ],
  },
  {
    id: 'day-27',
    dateNum: '27',
    dateLabel: 'Thứ bảy',
    isWeekend: true,
    sessions: [
      { time: '20:00', actual: 18000000, max: 30000000 },
    ],
  },
  {
    id: 'day-26',
    dateNum: '26',
    dateLabel: 'Thứ sáu',
    isWeekend: false,
    sessions: [
      { time: '20:00', actual: 12000000, max: 30000000 },
    ],
  },
];

const TIME_TABS = [
  { id: '7d', label: '7D' },
  { id: '30d', label: '30D' },
  { id: 'custom', labelVie: 'Custom', labelEng: 'Custom' },
];

const SHOWING_FILTER_TABS = [
  { id: 'upcoming', labelVie: 'Sắp tới', labelEng: 'Upcoming' },
  { id: 'past', labelVie: 'Đã qua', labelEng: 'Past' },
  { id: 'pending', labelVie: 'Chờ duyệt', labelEng: 'Pending' },
  { id: 'draft', labelVie: 'Nháp', labelEng: 'Draft' },
];

// ─────────────────────────────────────────
// EventOverviewPage
// ─────────────────────────────────────────
export const EventOverviewPage = ({ language = 'Vie' }) => {
  const [timeRange, setTimeRange] = useState('7d');
  const [showingFilter, setShowingFilter] = useState('upcoming');
  const [expandedShowings, setExpandedShowings] = useState({ 'day-28': true });

  const toggleShowing = (id) => {
    setExpandedShowings((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="flex-grow p-6 overflow-y-auto space-y-6 flex flex-col bg-slate-950 text-slate-100 select-none">

      {/* ── Section: Tổng quan (Figma node 21988-43948) ── */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold text-white">
          {language === 'Vie' ? 'Tổng quan' : 'Overview'}
        </h2>
        <div className="flex gap-[10px]">
          {MOCK_OVERVIEW.map((item) => (
            <OverviewStatCard
              key={item.id}
              title={item.title}
              value={item.value}
              subLabel={item.subLabel}
              percentage={item.percentage}
            />
          ))}
        </div>
      </div>

      {/* ── Section: Doanh thu ── */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-100">
            {language === 'Vie' ? 'Doanh thu' : 'Revenue'}
          </h2>

          {/* Time range pill tabs */}
          <div className="flex gap-2 bg-slate-900 p-1.5 rounded-full border border-slate-800">
            {TIME_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTimeRange(tab.id)}
                className={`px-4 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  timeRange === tab.id
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label ?? (language === 'Vie' ? tab.labelVie : tab.labelEng)}
              </button>
            ))}
          </div>
        </div>

        {/* Metrics Carousel */}
        <MetricsCarousel metrics={MOCK_METRICS} />
      </div>

      {/* ── Section: Revenue Chart ── */}
      <RevenueChart data={MOCK_CHART_DATA} language={language} />

      {/* ── Section: Doanh thu của suất diễn ── */}
      <div className="flex flex-col gap-4 flex-grow">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className="text-base font-bold text-slate-100">
            {language === 'Vie' ? 'Doanh thu của suất diễn' : 'Revenue by Showings'}
          </h2>

          {/* Showing filter pill tabs */}
          <div className="flex gap-1.5 bg-slate-900 p-1.5 rounded-full border border-slate-800">
            {SHOWING_FILTER_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setShowingFilter(tab.id)}
                className={`px-4 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                  showingFilter === tab.id
                    ? 'bg-brand-500 text-white shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {language === 'Vie' ? tab.labelVie : tab.labelEng}
              </button>
            ))}
          </div>
        </div>

        {/* Showing Accordion List */}
        <div className="space-y-3">
          {MOCK_SHOWINGS.map((showing) => (
            <ShowingAccordion
              key={showing.id}
              showing={showing}
              isExpanded={!!expandedShowings[showing.id]}
              onToggle={toggleShowing}
              language={language}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

EventOverviewPage.propTypes = {
  language: PropTypes.oneOf(['Vie', 'Eng']),
};

export default EventOverviewPage;
