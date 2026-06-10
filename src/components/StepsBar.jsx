import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const StepsBar = ({
  activeStep = 1,
  steps = [
    'Thông tin sự kiện',
    'Cấu hình vé',
    'Cấu hình sơ đồ',
    'Cấu hình thanh toán',
    'Hoàn tất'
  ],
  className = '',
  ...props
}) => {
  return (
    <div className={`flex items-center w-full justify-between gap-2 overflow-x-auto py-2 scrollbar-none ${className}`} {...props}>
      {steps.map((step, idx) => {
        const stepNum = idx + 1;
        const isActive = stepNum === activeStep;
        const isCompleted = stepNum < activeStep;

        return (
          <div key={idx} className="flex items-center gap-2 shrink-0 last:flex-grow-0 flex-grow">
            {/* Step circle */}
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 border
                  ${isActive 
                    ? 'bg-brand-500 border-brand-500 text-white shadow-lg shadow-brand-500/20' 
                    : isCompleted 
                      ? 'bg-slate-800 border-slate-700 text-brand-400' 
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
              >
                {isCompleted ? (
                  <Icon name="check" size={14} className="text-brand-400" strokeWidth={3} />
                ) : (
                  stepNum
                )}
              </div>

              {/* Step Label */}
              <span
                className={`text-xs font-semibold whitespace-nowrap transition-colors duration-300
                  ${isActive 
                    ? 'text-slate-100' 
                    : isCompleted 
                      ? 'text-slate-400' 
                      : 'text-slate-600'
                  }`}
              >
                {step}
              </span>
            </div>

            {/* Line separator (only if not the last step) */}
            {idx < steps.length - 1 && (
              <div 
                className={`h-[1px] flex-grow min-w-[20px] mx-2 transition-colors duration-300
                  ${isCompleted 
                    ? 'bg-brand-500/50' 
                    : 'bg-slate-800/80'
                  }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

StepsBar.propTypes = {
  /** Currently active step (1-based index) */
  activeStep: PropTypes.number,
  /** Array of step labels (all strings) */
  steps: PropTypes.arrayOf(PropTypes.string),
  /** Extra class styles */
  className: PropTypes.string,
};
