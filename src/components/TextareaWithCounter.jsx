import React from 'react';
import PropTypes from 'prop-types';

export const TextareaWithCounter = ({
  label = '',
  placeholder = 'Nhập nội dung...',
  value = '',
  onChange,
  maxLength = 100,
  required = false,
  error = '',
  className = '',
  ...props
}) => {
  const currentLength = value ? value.length : 0;

  const handleChange = (e) => {
    const val = e.target.value;
    if (val.length <= maxLength && onChange) {
      onChange(e);
    }
  };

  return (
    <div className={`flex flex-col gap-2 w-full ${className}`} {...props}>
      {/* Label and Required Marker */}
      {label && (
        <label className="text-sm font-semibold text-slate-100 flex items-center gap-1 select-none">
          {label}
          {required && <span className="text-rose-500 font-bold">*</span>}
        </label>
      )}

      {/* Input Textarea Container */}
      <div 
        className={`relative flex flex-col border bg-white rounded-lg transition-all duration-200 overflow-hidden
          ${error 
            ? 'border-rose-500/80 shadow-sm shadow-rose-950/10' 
            : 'border-slate-300 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500/20 hover:border-slate-400'
          }`}
      >
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
          rows={3}
          className="w-full bg-transparent border-none text-sm text-slate-900 placeholder-[#808089] p-3.5 outline-none resize-y min-h-[90px] leading-relaxed scrollbar-thin"
        />

        {/* Word/Char Counter */}
        {maxLength && (
          <div className="absolute bottom-2 right-3 pointer-events-none select-none">
            <span className={`text-2xs font-semibold ${currentLength >= maxLength ? 'text-rose-400 font-bold' : 'text-slate-500'}`}>
              ({currentLength}/{maxLength})
            </span>
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <span className="text-2xs font-semibold text-rose-500 mt-0.5 ml-1 animate-pulse">
          {error}
        </span>
      )}
    </div>
  );
};

TextareaWithCounter.propTypes = {
  /** Input label string */
  label: PropTypes.string,
  /** Input placeholder string */
  placeholder: PropTypes.string,
  /** Controlled value of textarea */
  value: PropTypes.string,
  /** Change callback passing React event */
  onChange: PropTypes.func,
  /** Custom character limit */
  maxLength: PropTypes.number,
  /** Whether the field is mandatory */
  required: PropTypes.bool,
  /** Error message shown below input */
  error: PropTypes.string,
  /** Custom CSS classes */
  className: PropTypes.string,
};
