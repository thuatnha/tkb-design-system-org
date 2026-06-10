import React from 'react';
import PropTypes from 'prop-types';

/**
 * DonutChart — Biểu đồ vòng tròn SVG tái sử dụng.
 *
 * Thiết kế chuẩn Figma node 21988-43948:
 *  - Vòng ngoài (track): màu xanh lá Green 500 (#2DC275) — phần đã đạt
 *  - Phần còn lại:       màu vàng Yellow 60  (#FFB700) — phần chưa đạt
 *  - Lỗ giữa:           nền tối (#27272A) che đi tạo hiệu ứng donut
 *  - Text % ở giữa:     Green 500, Inter Bold 18px
 */
export const DonutChart = ({
  percentage = 0,
  size = 98,
  strokeWidth = 10,
  trackColor = '#2DC275',
  remainderColor = '#FFB700',
  backgroundColor = '#27272A',
  textColor = '#2DC275',
}) => {
  const radius = (size - strokeWidth) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const circumference = 2 * Math.PI * radius;

  const clampedPct = Math.min(100, Math.max(0, percentage));
  // Track arc = percentage portion (starts from top → clockwise)
  const trackDash = (clampedPct / 100) * circumference;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      aria-label={`${clampedPct}%`}
      role="img"
    >
      {/* Background full circle (gray base) */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        stroke={remainderColor}
        strokeWidth={strokeWidth}
        fill="none"
      />

      {/* Track arc (achievement — green, drawn on top of yellow) */}
      <circle
        cx={cx}
        cy={cy}
        r={radius}
        stroke={trackColor}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={`${trackDash} ${circumference - trackDash}`}
        strokeDashoffset={circumference / 4} /* rotate start to top (12 o'clock) */
        strokeLinecap="round"
        style={{ transform: 'rotate(-90deg)', transformOrigin: `${cx}px ${cy}px` }}
      />

      {/* Inner hole circle — creates donut illusion */}
      <circle
        cx={cx}
        cy={cy}
        r={radius - strokeWidth / 2}
        fill={backgroundColor}
      />

      {/* Percentage text centered */}
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        fill={textColor}
        fontSize={18}
        fontFamily="Inter, sans-serif"
        fontWeight={700}
      >
        {`${clampedPct}%`}
      </text>
    </svg>
  );
};

DonutChart.propTypes = {
  /** Phần trăm hoàn thành (0–100) */
  percentage: PropTypes.number,
  /** Kích thước SVG (px) */
  size: PropTypes.number,
  /** Độ dày vòng tròn */
  strokeWidth: PropTypes.number,
  /** Màu phần đã đạt (track) */
  trackColor: PropTypes.string,
  /** Màu phần còn lại */
  remainderColor: PropTypes.string,
  /** Màu nền tâm donut */
  backgroundColor: PropTypes.string,
  /** Màu chữ % ở giữa */
  textColor: PropTypes.string,
};

export default DonutChart;
