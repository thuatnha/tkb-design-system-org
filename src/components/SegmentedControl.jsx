import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const SegmentedControl = ({
  options = [],
  value = '',
  onChange,
  className = '',
  ...props
}) => {
  return (
    <div 
      className={`flex items-center bg-slate-950 border border-slate-800 p-1.5 rounded-xl w-full max-w-sm ${className}`} 
      {...props}
    >
      {options.map((opt) => {
        const isSelected = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange && onChange(opt.id)}
            className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 text-xs font-bold rounded-lg transition-all duration-300 select-none cursor-pointer
              ${isSelected 
                ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20 active:scale-97' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/50'
              }`}
          >
            {opt.icon && (
              <Icon 
                name={opt.icon} 
                size={14} 
                className={isSelected ? 'text-white' : 'text-slate-500 group-hover:text-slate-400'} 
              />
            )}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
};

SegmentedControl.propTypes = {
  /** Array of selectable segments: { id, label, icon } */
  options: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.string,
    })
  ).isRequired,
  /** ID of the active selected segment */
  value: PropTypes.string,
  /** Change callback returning selected segment ID */
  onChange: PropTypes.func,
  /** Custom outer wrapper CSS classes */
  className: PropTypes.string,
};
