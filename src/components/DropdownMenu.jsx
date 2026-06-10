import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const DropdownMenu = ({
  trigger,
  items = [],
  align = 'right',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const alignClasses = {
    left: 'left-0 origin-top-left',
    right: 'right-0 origin-top-right',
  };

  const handleItemClick = (onClick) => {
    if (onClick) {
      onClick();
    }
    setIsOpen(false);
  };

  return (
    <div className={`relative inline-block ${className}`} ref={menuRef}>
      {/* Clickable trigger area */}
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger || (
          <button
            type="button"
            className="p-2 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-full transition-colors duration-200 active:scale-95 cursor-pointer"
          >
            <Icon name="dots-vertical" size={18} />
          </button>
        )}
      </div>

      {/* Menu overlay list */}
      {isOpen && (
        <div
          className={`absolute mt-1.5 w-44 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl z-40 animate-fadeIn
            ${alignClasses[align] || alignClasses.right}`}
        >
          <div className="py-1">
            {items.map((item, idx) => {
              if (item.divider) {
                return <div key={`div-${idx}`} className="border-t border-slate-800 my-1" />;
              }

              const isDanger = item.variant === 'danger';

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleItemClick(item.onClick)}
                  className={`w-full flex items-center gap-2.5 px-4 py-2.5 text-xs text-left cursor-pointer transition-colors
                    ${
                      isDanger
                        ? 'text-rose-500 hover:bg-rose-500/10'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                    }`}
                >
                  {item.icon && (
                    <Icon
                      name={item.icon}
                      size={14}
                      className={isDanger ? 'text-rose-500' : 'text-slate-400'}
                    />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

DropdownMenu.propTypes = {
  /** Optional custom trigger element */
  trigger: PropTypes.node,
  /** Array of menu items */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string,
      icon: PropTypes.string,
      onClick: PropTypes.func,
      variant: PropTypes.oneOf(['default', 'danger']),
      divider: PropTypes.bool,
    })
  ).isRequired,
  /** Alignment: 'left' | 'right' */
  align: PropTypes.oneOf(['left', 'right']),
  /** Custom extra styling classes */
  className: PropTypes.string,
};
