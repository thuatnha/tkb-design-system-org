import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';
import { Badge } from './Badge';
import { Divider } from './Divider';

const DEFAULT_ACTIONS = [
  { id: 'overview', icon: 'chart-pie', label: 'Tổng quan' },
  { id: 'members', icon: 'person', label: 'Thành viên' },
  { id: 'orders', icon: 'receipt-list', label: 'Đơn hàng' },
  { id: 'lock', icon: 'pencil-paper', label: 'Khoá ghế / Đặt vé mời' },
  { id: 'edit', icon: 'pencil-paper', label: 'Chỉnh sửa' },
];

export const EventCard = ({
  title,
  items = [],
  imageSrc,
  status = 'brand',
  statusLabel = 'Sắp tới',
  actions = DEFAULT_ACTIONS,
  onAction,
  className = '',
  ...props
}) => {
  return (
    <div
      className={`flex flex-col bg-slate-900 border border-slate-800/80 rounded-2xl overflow-hidden hover:border-slate-700 hover:shadow-xl hover:shadow-black/30 transition-all duration-300 w-full max-w-full ${className}`}
      {...props}
    >
      {/* Main Body Section (Horizontal row layout with padding) */}
      <div className="flex flex-col sm:flex-row p-4 gap-4 flex-grow">
        {/* Event Banner Image container */}
        <div className="relative w-full aspect-video sm:w-[200px] sm:h-[108px] sm:aspect-[200/108] shrink-0 bg-slate-950 rounded-xl overflow-hidden">
          <img
            src={imageSrc}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
          />
          {statusLabel && (
            <Badge
              variant="filled"
              color={status}
              className="absolute top-3 left-3 shadow-lg backdrop-blur-md"
            >
              {statusLabel}
            </Badge>
          )}
        </div>

        {/* Event Details Content */}
        <div className="flex flex-col gap-3 flex-grow justify-start pt-0.5">
          {/* Title */}
          <h3 className="text-base sm:text-md font-bold text-slate-100 line-clamp-2 leading-snug hover:text-brand-400 cursor-pointer transition-all duration-200">
            {title}
          </h3>

          {/* Dynamic Items */}
          <div className="space-y-2.5">
            {items.map((item, index) => {
              const isBrandItem = typeof item.content === 'string' && (item.icon === 'calendar' || item.icon === 'location-pin');
              return (
                <div key={item.id || index} className="flex items-start gap-2.5">
                  {item.icon && (
                    <Icon name={item.icon} size={16} className={`${isBrandItem ? 'text-slate-300' : 'text-slate-500'} mt-0.5`} />
                  )}
                  <div
                    className={`text-xs leading-normal flex-grow ${
                      isBrandItem ? 'text-brand-500 font-semibold' : 'text-slate-400'
                    }`}
                  >
                    {item.content}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Divider orientation="horizontal" className="w-full" />

      {/* Dynamic Actions footer */}
      <div className="flex flex-wrap sm:flex-nowrap bg-slate-900/50 w-full">
        {actions.map((action) => {
          const isDisabled = !!action.disabled;
          return (
            <button
              key={action.id}
              type="button"
              disabled={isDisabled}
              onClick={() => {
                if (action.onClick) action.onClick(action.id);
                if (onAction) onAction(action.id);
              }}
              className={`flex-1 flex flex-col items-center justify-center gap-1.5 py-4 px-2 text-2xs font-semibold border-r border-slate-800/80 last:border-r-0 select-none min-w-[70px] sm:min-w-0 transition-all duration-200
                ${isDisabled 
                  ? 'opacity-40 cursor-not-allowed text-slate-500 bg-slate-950/20' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30 cursor-pointer active:scale-97'
                }
                ${action.className || ''}
              `}
            >
              {action.icon && (
                <Icon 
                  name={action.icon} 
                  size={15} 
                  className={isDisabled ? 'text-slate-600' : action.iconClassName || 'text-slate-400'} 
                />
              )}
              <span className="text-center truncate max-w-full">{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

EventCard.propTypes = {
  /** Event title text */
  title: PropTypes.string.isRequired,
  /** Dynamic descriptive rows of items: { id, icon, content } */
  items: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      icon: PropTypes.string,
      content: PropTypes.node.isRequired,
    })
  ),
  /** Image banner path/URI */
  imageSrc: PropTypes.string.isRequired,
  /** State theme for status badge: 'brand', 'gray', 'yellow', 'red' */
  status: PropTypes.oneOf(['green', 'brand', 'gray', 'yellow', 'red']),
  /** Label inside status badge */
  statusLabel: PropTypes.string,
  /** Dynamic list of actions shown in footer: { id, icon, label, disabled, className, onClick } */
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      icon: PropTypes.string,
      label: PropTypes.string.isRequired,
      disabled: PropTypes.bool,
      className: PropTypes.string,
      iconClassName: PropTypes.string,
      onClick: PropTypes.func,
    })
  ),
  /** Action click callback returning action type */
  onAction: PropTypes.func,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
