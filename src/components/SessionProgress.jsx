import React from 'react';
import PropTypes from 'prop-types';

/**
 * SessionProgress — Hiển thị tiến độ doanh thu của 1 suất diễn.
 * Gồm: giờ chiếu, thanh progress "Thực tế" (brand-500) và "Tối đa" (slate).
 */
export const SessionProgress = ({ time, actual, max, language = 'Vie' }) => {
  const percentage = Math.min(100, Math.round((actual / max) * 100));

  return (
    <div className="bg-slate-900/60 border border-white/5 rounded-xl p-4 space-y-3.5">
      {/* Showtime label */}
      <div className="text-xs font-semibold text-slate-400">{time}</div>

      {/* Actual Revenue */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">
            {language === 'Vie' ? 'Thực tế' : 'Actual'}
          </span>
          <span className="text-sm font-semibold text-brand-500">
            {actual.toLocaleString('vi-VN')}đ
          </span>
        </div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-500 rounded-full transition-all duration-500"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Maximum Revenue */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <span className="text-xs text-slate-400">
            {language === 'Vie' ? 'Tối đa' : 'Maximum'}
          </span>
          <span className="text-sm font-medium text-white">
            {max.toLocaleString('vi-VN')}đ
          </span>
        </div>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-slate-700 rounded-full w-full" />
        </div>
      </div>
    </div>
  );
};

SessionProgress.propTypes = {
  /** Giờ chiếu, ví dụ: '20:00' */
  time: PropTypes.string.isRequired,
  /** Doanh thu thực tế (VND) */
  actual: PropTypes.number.isRequired,
  /** Doanh thu tối đa/mục tiêu (VND) */
  max: PropTypes.number.isRequired,
  /** Ngôn ngữ hiển thị label */
  language: PropTypes.oneOf(['Vie', 'Eng']),
};

export default SessionProgress;
