import React from 'react';
import PropTypes from 'prop-types';

export const TabGroup = ({
  tabs = [],
  activeTab,
  onChange,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`inline-flex p-1 bg-slate-900 border border-slate-800 rounded-xl ${className}`}
      {...props}
    >
      {tabs.map((tab) => {
        const isString = typeof tab === 'string';
        const tabId = isString ? tab : tab.id;
        const tabLabel = isString ? tab : tab.label;
        const tabCount = isString ? null : tab.count;
        const isActive = activeTab === tabId;

        return (
          <button
            key={tabId}
            type="button"
            onClick={() => onChange && onChange(tabId)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer select-none active:scale-98
              ${
                isActive
                  ? 'bg-brand-500 text-white shadow-md shadow-brand-500/10'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
          >
            <span>{tabLabel}</span>
            {tabCount !== null && tabCount !== undefined && (
              <span
                className={`inline-flex items-center justify-center px-2 py-0.5 text-2xs font-bold rounded-full transition-all duration-300
                  ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-800 text-slate-400'
                  }`}
              >
                {tabCount}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

TabGroup.propTypes = {
  /** Array of tabs. Can be strings or objects: { id, label, count } */
  tabs: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        label: PropTypes.string.isRequired,
        count: PropTypes.number,
      }),
    ])
  ).isRequired,
  /** ID of the active tab */
  activeTab: PropTypes.string,
  /** Callback function when a tab is selected */
  onChange: PropTypes.func,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
