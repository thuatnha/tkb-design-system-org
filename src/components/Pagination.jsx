import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  className = '',
  ...props
}) => {
  if (totalPages <= 1) return null;

  const handlePrev = () => {
    if (currentPage > 1 && onPageChange) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages && onPageChange) {
      onPageChange(currentPage + 1);
    }
  };

  // Generate page numbers to display
  const getPages = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      pages.push(i);
    }
    return pages;
  };

  const pages = getPages();

  return (
    <nav
      className={`inline-flex items-center gap-2.5 bg-slate-900 border border-slate-800/80 px-4 py-2.5 rounded-2xl ${className}`}
      {...props}
    >
      {/* Previous Button */}
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={handlePrev}
        className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent cursor-pointer active:scale-95 transition-all duration-300"
      >
        <Icon name="chevron-left" size={16} />
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1.5">
        {pages.map((page) => {
          const isActive = currentPage === page;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange && onPageChange(page)}
              className={`inline-flex items-center justify-center w-9 h-9 rounded-xl font-semibold text-sm transition-all duration-300 cursor-pointer active:scale-95 select-none
                ${
                  isActive
                    ? 'bg-brand-500 text-white shadow-md shadow-brand-500/10'
                    : 'text-slate-400 border border-transparent hover:text-slate-200 hover:bg-slate-800'
                }`}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={handleNext}
        className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent cursor-pointer active:scale-95 transition-all duration-300"
      >
        <Icon name="chevron-right" size={16} />
      </button>
    </nav>
  );
};

Pagination.propTypes = {
  /** The current active page number (1-indexed) */
  currentPage: PropTypes.number.isRequired,
  /** Total number of pages */
  totalPages: PropTypes.number.isRequired,
  /** Callback when page is selected */
  onPageChange: PropTypes.func,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
