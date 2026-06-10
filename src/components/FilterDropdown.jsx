import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const FilterDropdown = ({
  label,
  options = [],
  value,
  onChange,
  className = '',
  minWidth = '120px',
  defaultValue,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const defaultVal = defaultValue !== undefined ? defaultValue : (options[0]?.value);
  const isSelected = value !== undefined && value !== defaultVal;

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  const handleOptionClick = (val) => {
    if (onChange) {
      onChange(val);
    }
    setIsOpen(false);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    if (onChange) {
      onChange(defaultVal);
    }
    setIsOpen(false);
  };

  return (
    <div className={`relative inline-block ${className}`} ref={dropdownRef}>
      {/* Pill button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`border rounded-full px-4 py-2.5 text-xs font-semibold focus:outline-hidden cursor-pointer flex items-center justify-between gap-2.5 select-none active:scale-[0.98] transition-all ${
          isSelected
            ? 'bg-brand-500 border-transparent text-white hover:bg-brand-600'
            : 'bg-[#27272A] border-slate-700/60 text-white hover:bg-slate-800/85'
        }`}
        style={{ minWidth }}
      >
        <span>{selectedOption ? selectedOption.label : label}</span>
        
        {isSelected ? (
          <span
            onClick={handleClear}
            className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-white text-brand-500 hover:scale-110 transition-transform shrink-0 select-none"
          >
            <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </span>
        ) : (
          <Icon
            name="chevron-down"
            size={10}
            className={`transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      {/* Dropdown Options List */}
      {isOpen && (
        <div
          className="absolute right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-2xl z-40 overflow-hidden py-1.5 animate-fadeIn"
          style={{ minWidth: '180px' }}
        >
          {options.map((option) => {
            const isActive = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleOptionClick(option.value)}
                className="w-full flex items-center justify-between gap-4 px-4 py-3 text-left transition-colors duration-150 cursor-pointer hover:bg-slate-50"
              >
                <span
                  className={`text-sm ${
                    isActive
                      ? 'text-brand-500 font-semibold'
                      : 'text-slate-700 font-normal'
                  }`}
                >
                  {option.label}
                </span>
                {isActive && (
                  <span className="text-brand-500 shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

FilterDropdown.propTypes = {
  /** Default label if no option selected */
  label: PropTypes.string,
  /** Options list array: [{ label: 'Tất cả', value: 'all' }] */
  options: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      value: PropTypes.any.isRequired,
    })
  ).isRequired,
  /** Current selected value */
  value: PropTypes.any,
  /** Callback triggered on option select: onChange(value) */
  onChange: PropTypes.func,
  /** Extra container class names */
  className: PropTypes.string,
  /** Custom minWidth of pill button */
  minWidth: PropTypes.string,
  /** Custom default value for clear/reset action */
  defaultValue: PropTypes.any,
};

