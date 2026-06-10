import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

/**
 * StatCard — Thẻ hiển thị một chỉ số đơn lẻ (doanh thu, vé bán, v.v.)
 * Dùng trong MetricsCarousel hoặc standalone.
 */
export const StatCard = ({ title, value, clickable = false, onClick }) => {
  return (
    <div
      className="bg-[#27272A]/20 border border-white/5 rounded-xl p-4 flex flex-col justify-between gap-3 min-w-[220px] flex-1 hover:border-white/10 transition-colors"
      onClick={clickable ? onClick : undefined}
      style={clickable ? { cursor: 'pointer' } : undefined}
    >
      <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
        <span>{title}</span>
        {clickable && (
          <Icon name="chevron-right" size={12} className="text-slate-500" />
        )}
      </div>
      <div className="text-xl font-bold text-brand-500 truncate">
        {value}
      </div>
    </div>
  );
};

StatCard.propTypes = {
  /** Nhãn tiêu đề chỉ số */
  title: PropTypes.string.isRequired,
  /** Giá trị hiển thị (dạng chuỗi đã định dạng) */
  value: PropTypes.string.isRequired,
  /** Nếu true, hiện icon chevron và cho phép click */
  clickable: PropTypes.bool,
  /** Callback khi click (chỉ dùng khi clickable = true) */
  onClick: PropTypes.func,
};

export default StatCard;
