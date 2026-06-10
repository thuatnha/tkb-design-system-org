import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const SidebarItem = ({
  icon,
  label,
  isActive = false,
  badgeCount,
  isCollapsed = false,
  onClick,
  hasSubItems = false,
  isExpanded = false,
  isSubItem = false,
  className = '',
  ...props
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center w-full py-3 text-sm transition-all duration-300 group cursor-pointer select-none active:scale-98 rounded-xl
        ${isSubItem ? 'px-3 text-xs' : 'px-4 font-semibold'}
        ${isSubItem && !isCollapsed ? 'pl-11' : ''}
        ${
          isActive
            ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
        } ${isCollapsed ? 'justify-center' : 'justify-between'} ${className}`}
      {...props}
    >
      <div className="flex items-center gap-3">
        {icon && (
          <Icon
            name={icon}
            size={isSubItem ? 14 : 18}
            className={`transition-colors duration-300 ${
              isActive ? 'text-brand-400' : 'text-slate-500 group-hover:text-slate-300'
            }`}
          />
        )}
        {isSubItem && !icon && !isCollapsed && (
          <span
            className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-300 ${
              isActive ? 'bg-brand-400' : 'bg-slate-600 group-hover:bg-slate-400'
            }`}
          />
        )}
        {!isCollapsed && <span className="truncate">{label}</span>}
      </div>

      {!isCollapsed && (
        <div className="flex items-center gap-1.5">
          {badgeCount !== undefined && badgeCount !== null && (
            <span
              className={`inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-2xs font-bold rounded-full transition-all duration-300
                ${
                  isActive
                    ? 'bg-brand-500 text-white'
                    : 'bg-slate-800 text-slate-400 group-hover:bg-slate-700'
                }`}
            >
              {badgeCount}
            </span>
          )}
          {hasSubItems && (
            <Icon
              name="chevron-down"
              size={14}
              className={`text-slate-500 transition-transform duration-300 ${
                isExpanded ? 'rotate-180 text-slate-300' : 'rotate-0 group-hover:text-slate-300'
              }`}
            />
          )}
        </div>
      )}
    </button>
  );
};

SidebarItem.propTypes = {
  /** Icon name string from our Icon catalog */
  icon: PropTypes.string,
  /** Link display label */
  label: PropTypes.string.isRequired,
  /** Is this item currently selected? */
  isActive: PropTypes.bool,
  /** Optional badge count shown on the right */
  badgeCount: PropTypes.number,
  /** Hides label and displays icon only */
  isCollapsed: PropTypes.bool,
  /** Click action callback */
  onClick: PropTypes.func,
  /** Does this item have nested options? */
  hasSubItems: PropTypes.bool,
  /** Is the submenu expanded? */
  isExpanded: PropTypes.bool,
  /** Is this item a submenu choice? */
  isSubItem: PropTypes.bool,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
