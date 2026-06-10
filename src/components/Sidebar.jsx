import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { SidebarItem } from './SidebarItem';
import { Icon } from './Icon';
import { Divider } from './Divider';

export const Sidebar = ({
  items = [],
  activeItem,
  onItemSelect,
  isCollapsed = false,
  onCollapseToggle,
  language = 'Vie',
  onLanguageChange,
  isMobileOpen = false,
  onCloseMobile,
  className = '',
  ...props
}) => {
  const [expandedItems, setExpandedItems] = useState({
    community: true, // Expand community by default
  });

  const handleParentClick = (itemId) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  return (
    <aside
      className={`flex flex-col bg-slate-900 border-r border-slate-800/80 h-screen transition-all duration-300 select-none
        fixed md:relative z-40 top-0 bottom-0 left-0
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        ${isCollapsed ? 'w-20' : 'w-64'} ${className}`}
      {...props}
    >
      {/* Sidebar Top Header (Brand / Logo) */}
      <div className="flex items-center justify-between px-5 py-6 border-b border-slate-800/50">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center border border-brand-500/20 shrink-0 text-brand-400">
            <Icon name="ticket" size={20} />
          </div>
          {!isCollapsed && (
            <span className="text-base font-extrabold tracking-tight bg-gradient-to-r from-brand-400 to-emerald-400 bg-clip-text text-transparent truncate">
              Organizer Center
            </span>
          )}
        </div>
        {/* Toggle collapse on desktop, close menu on mobile */}
        {!isCollapsed && (
          <button
            type="button"
            onClick={onCollapseToggle || onCloseMobile}
            className="text-slate-500 hover:text-slate-300 transition-colors duration-200 cursor-pointer"
          >
            <span className="hidden md:inline">
              {onCollapseToggle && <Icon name="chevron-left" size={16} />}
            </span>
            <span className="inline md:hidden">
              {onCloseMobile && <Icon name="chevron-left" size={16} />}
            </span>
          </button>
        )}
      </div>

      {/* Navigation List */}
      <nav className="flex-grow p-4 space-y-1.5 overflow-y-auto">
        {items.map((item) => {
          const hasSubItems = item.subItems && item.subItems.length > 0;
          const isExpanded = !!expandedItems[item.id];
          const isParentActive =
            activeItem === item.id ||
            (hasSubItems && item.subItems.some((sub) => sub.id === activeItem));

          return (
            <React.Fragment key={item.id}>
              <SidebarItem
                icon={item.icon}
                label={item.label}
                isActive={isParentActive}
                badgeCount={item.badgeCount}
                isCollapsed={isCollapsed}
                hasSubItems={hasSubItems}
                isExpanded={isExpanded}
                onClick={() => {
                  if (hasSubItems) {
                    handleParentClick(item.id);
                  } else if (onItemSelect) {
                    onItemSelect(item.id);
                  }
                }}
              />

              {hasSubItems && isExpanded && !isCollapsed && (
                <div className="mt-1 space-y-1">
                  {item.subItems.map((subItem) => (
                    <SidebarItem
                      key={subItem.id}
                      icon={subItem.icon}
                      label={subItem.label}
                      isActive={activeItem === subItem.id}
                      badgeCount={subItem.badgeCount}
                      isCollapsed={isCollapsed}
                      isSubItem={true}
                      onClick={() => onItemSelect && onItemSelect(subItem.id)}
                    />
                  ))}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </nav>

      <Divider orientation="horizontal" className="px-4" />

      {/* Sidebar Footer (Language + Support) */}
      <div className="p-4 space-y-3">
        {/* Language Switcher */}
        {!isCollapsed ? (
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/40 border border-slate-800 rounded-xl">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Ngôn ngữ
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange && onLanguageChange(language === 'Vie' ? 'Eng' : 'Vie')}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-800 text-slate-300 rounded-lg text-xs font-bold hover:bg-slate-700 cursor-pointer active:scale-95 transition-all duration-200"
            >
              Vie
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => onLanguageChange && onLanguageChange(language === 'Vie' ? 'Eng' : 'Vie')}
            className="flex items-center justify-center w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold transition-colors"
          >
            Vie
          </button>
        )}

        {/* Support Link */}
        <SidebarItem
          icon="person-circle"
          label="Hỗ trợ"
          isActive={false}
          isCollapsed={isCollapsed}
          onClick={() => alert('Liên hệ hỗ trợ qua hotline hoặc email của Ticketbox!')}
        />
      </div>

      {/* Collapse button overlay for mobile/collapsed state */}
      {isCollapsed && onCollapseToggle && (
        <button
          type="button"
          onClick={onCollapseToggle}
          className="flex items-center justify-center w-full py-4 border-t border-slate-800/80 text-slate-500 hover:text-slate-300 transition-colors"
        >
          <Icon name="chevron-right" size={18} />
        </button>
      )}
    </aside>
  );
};

Sidebar.propTypes = {
  /** Navigation list item configurations */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      label: PropTypes.string.isRequired,
      icon: PropTypes.string,
      badgeCount: PropTypes.number,
      subItems: PropTypes.arrayOf(
        PropTypes.shape({
          id: PropTypes.string.isRequired,
          label: PropTypes.string.isRequired,
          icon: PropTypes.string,
          badgeCount: PropTypes.number,
        })
      ),
    })
  ).isRequired,
  /** ID of currently active navigation link */
  activeItem: PropTypes.string,
  /** Link selection handler */
  onItemSelect: PropTypes.func,
  /** Is sidebar collapsed to icon-only mode? */
  isCollapsed: PropTypes.bool,
  /** Collapse state toggle callback */
  onCollapseToggle: PropTypes.func,
  /** Selected language: 'Vie' or 'Eng' */
  language: PropTypes.string,
  /** Language switch callback */
  onLanguageChange: PropTypes.func,
  /** Is the mobile slideout sidebar open? */
  isMobileOpen: PropTypes.bool,
  /** Mobile close trigger callback */
  onCloseMobile: PropTypes.func,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
