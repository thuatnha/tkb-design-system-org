import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';
import { StatCard } from './StatCard';

/**
 * MetricsCarousel — Băng chuyền ngang hiển thị danh sách StatCard.
 * Hỗ trợ scroll ngang mượt mà và nút điều hướng sang phải.
 */
export const MetricsCarousel = ({ metrics = [] }) => {
  const carouselRef = useRef(null);

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 240, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group">
      <div
        ref={carouselRef}
        className="flex gap-4 overflow-x-auto scrollbar-none pb-1 select-none pr-12"
      >
        {metrics.map((metric) => (
          <StatCard
            key={metric.id}
            title={metric.title}
            value={metric.value}
            clickable={metric.clickable}
            onClick={metric.onClick}
          />
        ))}
      </div>

      {/* Gradient fade + scroll button */}
      <div className="absolute right-0 top-0 bottom-1 w-16 bg-gradient-to-l from-slate-950 to-transparent flex items-center justify-end pointer-events-none">
        <button
          type="button"
          onClick={scrollRight}
          className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white shadow-lg pointer-events-auto cursor-pointer"
          aria-label="Scroll right"
        >
          <Icon name="chevron-right" size={14} />
        </button>
      </div>
    </div>
  );
};

MetricsCarousel.propTypes = {
  /**
   * Danh sách chỉ số cần hiển thị.
   * Mỗi item: { id, title, value, clickable, onClick? }
   */
  metrics: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      title: PropTypes.string.isRequired,
      value: PropTypes.string.isRequired,
      clickable: PropTypes.bool,
      onClick: PropTypes.func,
    })
  ),
};

export default MetricsCarousel;
