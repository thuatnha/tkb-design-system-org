import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const RichTextEditor = ({
  label = '',
  placeholder = 'Nhập nội dung chi tiết...',
  value = '',
  onChange,
  required = false,
  formatLabel = 'Body text',
  colorLabel = 'Màu sắc',
  alignLabel = 'Căn lề',
  insertLabel = 'Chèn',
  className = '',
  ...props
}) => {
  // Mock interactive toolbar states
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [align, setAlign] = useState('left'); // 'left' | 'center' | 'right'

  const handleTextareaChange = (e) => {
    if (onChange) onChange(e);
  };

  return (
    <div className={`flex flex-col gap-2 w-full ${className}`} {...props}>
      {/* Label */}
      {label && (
        <label className="text-sm font-semibold text-slate-100 flex items-center gap-1 select-none">
          {label}
          {required && <span className="text-rose-500 font-bold">*</span>}
        </label>
      )}

      {/* Editor Container */}
      <div className="flex flex-col border border-slate-800 bg-slate-900 rounded-xl overflow-hidden focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500/20 hover:border-slate-700 transition-all duration-200">
        
        {/* Toolbar Header */}
        <div className="flex flex-wrap items-center gap-2 p-2 border-b border-slate-800 bg-slate-950/80">
          
          {/* Format Selection Dropdown */}
          <button
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 rounded-md hover:bg-slate-800 cursor-pointer"
          >
            <span>{formatLabel}</span>
            <Icon name="chevron-down" size={10} className="text-slate-500" />
          </button>

          {/* Vertical Divider */}
          <div className="w-[1px] h-5 bg-slate-800" />

          {/* Color Picker Toggle */}
          <button
            type="button"
            className="flex items-center gap-1 px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 rounded-md hover:bg-slate-800 cursor-pointer"
            title={colorLabel}
          >
            <div className="w-3.5 h-3.5 rounded bg-brand-500 border border-white/10" />
            <Icon name="chevron-down" size={10} className="text-slate-500" />
          </button>

          <div className="w-[1px] h-5 bg-slate-800" />

          {/* Formatting buttons */}
          <div className="flex items-center bg-slate-900 border border-slate-800 p-0.5 rounded-md gap-0.5">
            <button
              type="button"
              onClick={() => setIsBold(!isBold)}
              className={`w-7 h-7 text-xs font-bold rounded flex items-center justify-center transition-all cursor-pointer
                ${isBold 
                  ? 'bg-brand-500 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              title="Bold"
            >
              B
            </button>
            <button
              type="button"
              onClick={() => setIsItalic(!isItalic)}
              className={`w-7 h-7 text-xs italic font-semibold rounded flex items-center justify-center transition-all cursor-pointer
                ${isItalic 
                  ? 'bg-brand-500 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              title="Italic"
            >
              I
            </button>
            <button
              type="button"
              onClick={() => setIsUnderline(!isUnderline)}
              className={`w-7 h-7 text-xs underline font-semibold rounded flex items-center justify-center transition-all cursor-pointer
                ${isUnderline 
                  ? 'bg-brand-500 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              title="Underline"
            >
              U
            </button>
          </div>

          <div className="w-[1px] h-5 bg-slate-800" />

          {/* Alignment buttons */}
          <div className="flex items-center bg-slate-900 border border-slate-800 p-0.5 rounded-md gap-0.5" title={alignLabel}>
            <button
              type="button"
              onClick={() => setAlign('left')}
              className={`w-7 h-7 rounded flex items-center justify-center transition-all cursor-pointer
                ${align === 'left' 
                  ? 'bg-brand-500 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
            >
              <Icon name="bars" size={13} className="scale-x-75 origin-left" />
            </button>
            <button
              type="button"
              onClick={() => setAlign('center')}
              className={`w-7 h-7 rounded flex items-center justify-center transition-all cursor-pointer
                ${align === 'center' 
                  ? 'bg-brand-500 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
            >
              <Icon name="bars" size={13} />
            </button>
            <button
              type="button"
              onClick={() => setAlign('right')}
              className={`w-7 h-7 rounded flex items-center justify-center transition-all cursor-pointer
                ${align === 'right' 
                  ? 'bg-brand-500 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
            >
              <Icon name="bars" size={13} className="scale-x-75 origin-right" />
            </button>
          </div>

          <div className="w-[1px] h-5 bg-slate-800" />

          {/* Insert Media Actions */}
          <button
            type="button"
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200 rounded-md hover:bg-slate-800 cursor-pointer"
            title={insertLabel}
          >
            <Icon name="plus" size={12} className="text-slate-400" />
            <span>{insertLabel}</span>
          </button>

        </div>

        {/* Text Editor Area */}
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={handleTextareaChange}
          className={`w-full bg-transparent border-none text-sm text-slate-200 placeholder-slate-500 p-4 outline-none resize-y min-h-[180px] leading-relaxed scrollbar-thin
            ${isBold ? 'font-bold' : ''} 
            ${isItalic ? 'italic' : ''} 
            ${isUnderline ? 'underline' : ''}
            ${align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : 'text-left'}`}
        />

      </div>
    </div>
  );
};

RichTextEditor.propTypes = {
  /** Rich text editor label string */
  label: PropTypes.string,
  /** Input placeholder string */
  placeholder: PropTypes.string,
  /** Controlled content text */
  value: PropTypes.string,
  /** Change callback */
  onChange: PropTypes.func,
  /** Whether the field is mandatory */
  required: PropTypes.bool,
  /** Translation for Format dropdown selection */
  formatLabel: PropTypes.string,
  /** Translation for Color selector tooltip */
  colorLabel: PropTypes.string,
  /** Translation for Alignment buttons tooltip */
  alignLabel: PropTypes.string,
  /** Translation for Insert media button */
  insertLabel: PropTypes.string,
  /** Custom outer wrapper CSS classes */
  className: PropTypes.string,
};
