import React, { useState } from 'react';
import { ShowingAccordion } from './ShowingAccordion';

const SAMPLE_SHOWING_WEEKEND = {
  id: 'day-28',
  dateNum: '28',
  dateLabel: 'Chủ Nhật',
  isWeekend: true,
  sessions: [
    { time: '16:00', actual: 28000000, max: 30000000 },
    { time: '20:00', actual: 28000000, max: 30000000 },
  ],
};

const SAMPLE_SHOWING_WEEKDAY = {
  id: 'day-26',
  dateNum: '26',
  dateLabel: 'Thứ sáu',
  isWeekend: false,
  sessions: [
    { time: '20:00', actual: 12000000, max: 30000000 },
  ],
};

export default {
  title: 'Components/ShowingAccordion',
  component: ShowingAccordion,
  parameters: {
    backgrounds: { default: 'dark', values: [{ name: 'dark', value: '#09090B' }] },
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    isExpanded: { control: 'boolean' },
    language: { control: 'radio', options: ['Vie', 'Eng'] },
    onToggle: { action: 'toggled' },
  },
};

export const WeekendExpanded = {
  args: {
    showing: SAMPLE_SHOWING_WEEKEND,
    isExpanded: true,
    language: 'Vie',
  },
};

export const WeekendCollapsed = {
  args: {
    showing: SAMPLE_SHOWING_WEEKEND,
    isExpanded: false,
    language: 'Vie',
  },
};

export const WeekdayExpanded = {
  args: {
    showing: SAMPLE_SHOWING_WEEKDAY,
    isExpanded: true,
    language: 'Vie',
  },
};

export const InteractiveList = {
  render: () => {
    const [expanded, setExpanded] = useState({ 'day-28': true });
    const showings = [
      SAMPLE_SHOWING_WEEKEND,
      { id: 'day-27', dateNum: '27', dateLabel: 'Thứ bảy', isWeekend: true, sessions: [{ time: '20:00', actual: 18000000, max: 30000000 }] },
      SAMPLE_SHOWING_WEEKDAY,
    ];
    return (
      <div className="flex flex-col gap-3 w-[480px]">
        {showings.map((s) => (
          <ShowingAccordion
            key={s.id}
            showing={s}
            isExpanded={!!expanded[s.id]}
            onToggle={(id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }))}
            language="Vie"
          />
        ))}
      </div>
    );
  },
};
