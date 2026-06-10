import React, { useMemo } from 'react';
import PropTypes from 'prop-types';

// Chart constants
const CHART_WIDTH = 800;
const CHART_HEIGHT = 240;
const PADDING_LEFT = 50;
const PADDING_RIGHT = 50;
const PLOT_WIDTH = CHART_WIDTH - PADDING_LEFT - PADDING_RIGHT;
const PLOT_HEIGHT = 170;
const TOP_OFFSET = 25;
const MAX_REVENUE = 150; // billions
const MAX_TICKETS = 100; // percent

/**
 * RevenueChart — Biểu đồ SVG dual-axis:
 *  - Đường (line) màu tím = Doanh thu
 *  - Cột (bar) gradient vàng→xanh = Vé bán
 */
export const RevenueChart = ({ data = [], language = 'Vie' }) => {
  const points = useMemo(() => {
    return data.map((d, index) => {
      const x = PADDING_LEFT + index * (PLOT_WIDTH / Math.max(data.length - 1, 1));
      const yRev = TOP_OFFSET + PLOT_HEIGHT - (d.revenue * PLOT_HEIGHT / MAX_REVENUE);
      const yTick = TOP_OFFSET + PLOT_HEIGHT - (d.tickets * PLOT_HEIGHT / MAX_TICKETS);
      return { x, yRev, yTick, label: d.label, raw: d };
    });
  }, [data]);

  const linePath = useMemo(() => {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.yRev}`).join(' ');
  }, [points]);

  return (
    <div className="bg-[#27272A]/10 border border-white/5 rounded-xl p-5 flex flex-col gap-4">
      {/* Legend */}
      <div className="flex items-center gap-6 text-xs text-slate-400 font-medium select-none">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
          <span>{language === 'Vie' ? 'Doanh thu' : 'Revenue'}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-500" />
          <span>{language === 'Vie' ? 'Vé bán' : 'Tickets'}</span>
        </div>
      </div>

      {/* Responsive SVG */}
      <div className="w-full overflow-x-auto scrollbar-none">
        <svg
          className="min-w-[800px] w-full"
          viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
          fill="none"
          aria-label={language === 'Vie' ? 'Biểu đồ doanh thu' : 'Revenue chart'}
        >
          <defs>
            <linearGradient id="barGradientRC" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#2DC275" />
            </linearGradient>
          </defs>

          {/* Grid Lines */}
          {[0, 50, 100, 150].map((yVal) => {
            const y = TOP_OFFSET + PLOT_HEIGHT - (yVal * PLOT_HEIGHT / MAX_REVENUE);
            return (
              <g key={yVal} className="opacity-15">
                <line
                  x1={PADDING_LEFT}
                  y1={y}
                  x2={CHART_WIDTH - PADDING_RIGHT}
                  y2={y}
                  stroke="#FFFFFF"
                  strokeWidth={1}
                  strokeDasharray="4 4"
                />
              </g>
            );
          })}

          {/* Y Axis Labels — Left (Revenue) */}
          <text x={15} y={TOP_OFFSET + 4} fill="#808089" fontSize={10} fontWeight={500}>150B</text>
          <text x={15} y={TOP_OFFSET + (PLOT_HEIGHT * 1 / 3) + 4} fill="#808089" fontSize={10} fontWeight={500}>100B</text>
          <text x={20} y={TOP_OFFSET + (PLOT_HEIGHT * 2 / 3) + 4} fill="#808089" fontSize={10} fontWeight={500}>50B</text>
          <text x={30} y={TOP_OFFSET + PLOT_HEIGHT + 4} fill="#808089" fontSize={10} fontWeight={500}>0</text>

          {/* Y Axis Labels — Right (Tickets) */}
          <text x={CHART_WIDTH - 40} y={TOP_OFFSET + 4} fill="#808089" fontSize={10} fontWeight={500}>1M</text>
          <text x={CHART_WIDTH - 40} y={TOP_OFFSET + (PLOT_HEIGHT * 1 / 3) + 4} fill="#808089" fontSize={10} fontWeight={500}>660k</text>
          <text x={CHART_WIDTH - 40} y={TOP_OFFSET + (PLOT_HEIGHT * 2 / 3) + 4} fill="#808089" fontSize={10} fontWeight={500}>330k</text>
          <text x={CHART_WIDTH - 30} y={TOP_OFFSET + PLOT_HEIGHT + 4} fill="#808089" fontSize={10} fontWeight={500}>0</text>

          {/* Bar Charts (Tickets) */}
          {points.map((p) => {
            const barHeight = p.raw.tickets * PLOT_HEIGHT / MAX_TICKETS;
            const barWidth = 14;
            return (
              <rect
                key={`bar-${p.label}`}
                x={p.x - barWidth / 2}
                y={TOP_OFFSET + PLOT_HEIGHT - barHeight}
                width={barWidth}
                height={barHeight}
                rx={3}
                fill="url(#barGradientRC)"
              />
            );
          })}

          {/* Line Chart (Revenue) */}
          <path
            d={linePath}
            fill="none"
            stroke="#A855F7"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Line Points */}
          {points.map((p) => (
            <circle
              key={`dot-${p.label}`}
              cx={p.x}
              cy={p.yRev}
              r={4}
              fill="#A855F7"
              stroke="#FFFFFF"
              strokeWidth={1.5}
            />
          ))}

          {/* X Axis Labels & Tick Dots */}
          {points.map((p) => (
            <g key={`x-${p.label}`}>
              <circle cx={p.x} cy={TOP_OFFSET + PLOT_HEIGHT + 6} r={2} fill="#808089" opacity={0.6} />
              <text
                x={p.x}
                y={TOP_OFFSET + PLOT_HEIGHT + 20}
                fill="#808089"
                fontSize={10}
                fontWeight={500}
                textAnchor="middle"
              >
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

RevenueChart.propTypes = {
  /**
   * Dữ liệu biểu đồ. Mỗi điểm: { label, revenue (0-150B), tickets (0-100%) }
   */
  data: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      revenue: PropTypes.number.isRequired,
      tickets: PropTypes.number.isRequired,
    })
  ),
  /** Ngôn ngữ hiển thị */
  language: PropTypes.oneOf(['Vie', 'Eng']),
};

export default RevenueChart;
