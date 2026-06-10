import React, { useEffect } from 'react';
import PropTypes from 'prop-types';

export const Modal = ({
  isOpen = false,
  onClose,
  title,
  children,
  footer,
  size = 'md',
  className = '',
}) => {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Dialog container */}
      <div
        className={`bg-slate-900 border border-slate-800 rounded-2xl w-full shadow-2xl flex flex-col z-10 transition-all duration-300 animate-scaleUp overflow-hidden
          ${sizeClasses[size] || sizeClasses.md} ${className}`}
      >
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-800/65">
          {title && (
            <h3 className="text-base font-bold text-slate-100 tracking-wide select-none">
              {title}
            </h3>
          )}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-slate-500 hover:text-slate-300 hover:bg-slate-800/40 p-1.5 rounded-lg transition-colors cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* Body content */}
        <div className="flex-grow p-6 overflow-y-auto max-h-[calc(100vh-12rem)]">
          {children}
        </div>

        {/* Footer actions */}
        {footer && (
          <div className="px-6 py-4 bg-slate-950/20 border-t border-slate-800/60 flex justify-end gap-3">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

Modal.propTypes = {
  /** Is modal open? */
  isOpen: PropTypes.bool,
  /** Callback on close click or backdrop click */
  onClose: PropTypes.func,
  /** Modal header title */
  title: PropTypes.string,
  /** Body node contents */
  children: PropTypes.node,
  /** Footer node content actions (e.g. Buttons) */
  footer: PropTypes.node,
  /** Width size mappings */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** Custom extra styling classes */
  className: PropTypes.string,
};
