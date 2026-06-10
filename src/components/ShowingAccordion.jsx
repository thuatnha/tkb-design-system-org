import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';
import { SessionProgress } from './SessionProgress';

/**
 * ShowingAccordion — Accordion hiển thị thông tin 1 ngày diễn.
 * Header: ngày + badge (vàng = cuối tuần, xanh = ngày thường) + icon mở/đóng.
 * Content: danh sách SessionProgress khi expanded.
 */
export const ShowingAccordion = ({ showing, isExpanded = false, onToggle, language = 'Vie' }) => {
  return (
    <div className="bg-[#27272A]/25 border border-white/5 rounded-xl overflow-hidden transition-all duration-200">
      {/* Accordion Header */}
      <button
        type="button"
        onClick={() => onToggle && onToggle(showing.id)}
        className="w-full flex items-center justify-between p-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
        aria-expanded={isExpanded}
      >
        <div className="flex items-center gap-3">
          <span className="text-lg font-bold text-white leading-none">
            {showing.dateNum}
          </span>
          <span
            className={`px-2 py-0.5 rounded-sm text-[10px] font-bold leading-none ${
              showing.isWeekend
                ? 'bg-[#FFB800] text-slate-950'
                : 'bg-brand-500 text-white'
            }`}
          >
            {showing.dateLabel}
          </span>
        </div>
        <Icon
          name={isExpanded ? 'minus' : 'plus'}
          size={14}
          className="text-slate-400"
        />
      </button>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="p-4 pt-0 space-y-4 animate-fadeIn border-t border-white/5">
          {showing.sessions.map((session, idx) => (
            <SessionProgress
              key={idx}
              time={session.time}
              actual={session.actual}
              max={session.max}
              language={language}
            />
          ))}
        </div>
      )}
    </div>
  );
};

ShowingAccordion.propTypes = {
  /**
   * Dữ liệu ngày diễn.
   * Shape: { id, dateNum, dateLabel, isWeekend, sessions: [{ time, actual, max }] }
   */
  showing: PropTypes.shape({
    id: PropTypes.string.isRequired,
    dateNum: PropTypes.string.isRequired,
    dateLabel: PropTypes.string.isRequired,
    isWeekend: PropTypes.bool,
    sessions: PropTypes.arrayOf(
      PropTypes.shape({
        time: PropTypes.string.isRequired,
        actual: PropTypes.number.isRequired,
        max: PropTypes.number.isRequired,
      })
    ).isRequired,
  }).isRequired,
  /** Trạng thái mở rộng */
  isExpanded: PropTypes.bool,
  /** Callback khi toggle: (id) => void */
  onToggle: PropTypes.func,
  /** Ngôn ngữ hiển thị */
  language: PropTypes.oneOf(['Vie', 'Eng']),
};

export default ShowingAccordion;
