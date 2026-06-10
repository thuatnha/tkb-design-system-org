import React from 'react';
import PropTypes from 'prop-types';
import { DonutChart } from './DonutChart';

/**
 * OverviewStatCard — Thẻ thống kê tổng quan chuẩn Figma node 21988-43948.
 *
 * Layout:
 *   ┌─────────────────────────────────────────┐
 *   │  [Title label - 12px regular]           │
 *   │  ● [value - 18px bold]      [DonutChart]│
 *   │  [subLabel - 14px regular]              │
 *   └─────────────────────────────────────────┘
 *
 * Màu sắc:
 *   - Nền:        #27272A  (Global/Gray 100)
 *   - Bo góc:     12px
 *   - Bullet dot: Green 500 (#2DC275) · 8×8px
 *   - value:      White, Inter Bold 18px
 *   - subLabel:   White, Inter Regular 14px
 *   - title:      White, Inter Regular 12px
 */
export const OverviewStatCard = ({
  title,
  value,
  subLabel,
  percentage = 0,
  className = '',
}) => {
  return (
    <div
      className={`flex items-center gap-3 rounded-[12px] bg-[#27272A] px-3 py-4 flex-1 min-w-0 ${className}`}
    >
      {/* Left: text column */}
      <div className="flex flex-col gap-2 flex-1 min-w-0">
        {/* Title label */}
        <span className="text-xs font-normal text-white/70 leading-none">
          {title}
        </span>

        {/* Main value with bullet dot */}
        <div className="flex items-center gap-2">
          {/* Green bullet */}
          <span
            className="shrink-0 rounded-full bg-[#2DC275]"
            style={{ width: 8, height: 8 }}
            aria-hidden="true"
          />
          <span className="text-[18px] font-bold text-white leading-snug truncate">
            {value}
          </span>
        </div>

        {/* Sub-label (total) */}
        <span className="text-sm font-normal text-white leading-none">
          {subLabel}
        </span>
      </div>

      {/* Right: Donut chart */}
      <div className="shrink-0">
        <DonutChart percentage={percentage} size={98} strokeWidth={10} />
      </div>
    </div>
  );
};

OverviewStatCard.propTypes = {
  /** Tiêu đề nhỏ phía trên (12px) — ví dụ: "Doanh thu", "Số lượng vé đã bán" */
  title: PropTypes.string.isRequired,
  /** Giá trị chính (18px bold) — ví dụ: "500.000.000đ", "1.235 vé" */
  value: PropTypes.string.isRequired,
  /** Nhãn phụ bên dưới (14px) — ví dụ: "Tổng: 600.000.000đ" */
  subLabel: PropTypes.string.isRequired,
  /** Phần trăm hoàn thành hiển thị trên DonutChart (0–100) */
  percentage: PropTypes.number,
  /** Class tuỳ chỉnh thêm */
  className: PropTypes.string,
};

export default OverviewStatCard;
