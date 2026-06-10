import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const PrivacySelector = ({ value = 'public', onChange, language = 'Vie', disabled = false, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const options = {
    public: {
      label: language === 'Vie' ? 'Mọi người' : 'Public',
      icon: 'globe',
    },
    members: {
      label: language === 'Vie' ? 'Thành viên' : 'Members',
      icon: 'lock',
    },
  };

  const selected = options[value] || options.public;

  const handleSelect = (key) => {
    if (onChange) {
      onChange(key);
    }
    setIsOpen(false);
  };

  return (
    <div className={`relative inline-block ${className}`} ref={containerRef}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-transparent hover:bg-white/5 disabled:opacity-50 text-white rounded-[4px] text-xs font-medium select-none border border-white cursor-pointer transition-colors active:scale-95 duration-200"
      >
        <Icon name={selected.icon} size={12} className="text-white" />
        <span>{selected.label}</span>
        <Icon name="chevron-down" size={10} className="text-white/80" />
      </button>

      {isOpen && (
        <div className="absolute left-0 mt-1.5 w-36 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl z-50 animate-fadeIn">
          <button
            type="button"
            onClick={() => handleSelect('public')}
            className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-left cursor-pointer transition-colors
              ${value === 'public' ? 'bg-slate-800 text-brand-400 font-bold' : 'text-slate-300 hover:bg-slate-800/60'}`}
          >
            <Icon name="globe" size={12} className={value === 'public' ? 'text-brand-400' : 'text-slate-500'} />
            <span>{language === 'Vie' ? 'Mọi người' : 'Public'}</span>
          </button>
          <button
            type="button"
            onClick={() => handleSelect('members')}
            className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-left cursor-pointer transition-colors
              ${value === 'members' ? 'bg-slate-800 text-brand-400 font-bold' : 'text-slate-300 hover:bg-slate-800/60'}`}
          >
            <Icon name="lock" size={12} className={value === 'members' ? 'text-brand-400' : 'text-slate-500'} />
            <span>{language === 'Vie' ? 'Thành viên' : 'Members'}</span>
          </button>
        </div>
      )}
    </div>
  );
};

PrivacySelector.propTypes = {
  /** Active selected privacy option */
  value: PropTypes.oneOf(['public', 'members']),
  /** Selection change callback handler */
  onChange: PropTypes.func,
  /** Display language */
  language: PropTypes.oneOf(['Vie', 'Eng']),
  /** Is disabled? */
  disabled: PropTypes.bool,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
