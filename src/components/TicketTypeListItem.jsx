import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const TicketTypeListItem = ({
  ticket = { id: '', name: '' },
  onActionClick,
  language = 'Vie',
  className = '',
  ...props
}) => {
  return (
    <div
      className={`flex items-center justify-between p-3.5 bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800/80 rounded-xl transition-all select-none group ${className}`}
      {...props}
    >
      {/* Left controls: drag handle, ticket icon, and ticket name */}
      <div className="flex items-center gap-3.5 min-w-0">
        {/* Customized drag handle '=' exactly matching the image */}
        <div className="flex flex-col gap-1 w-3.5 cursor-grab active:cursor-grabbing py-1 shrink-0">
          <span className="h-0.5 bg-slate-500 rounded-sm w-full group-hover:bg-slate-400 transition-colors" />
          <span className="h-0.5 bg-slate-500 rounded-sm w-full group-hover:bg-slate-400 transition-colors" />
        </div>

        {/* Ticket Box/Ticket Icon */}
        <div className="text-slate-400 group-hover:text-slate-200 transition-colors shrink-0">
          <Icon name="ticket" size={18} strokeWidth={1.5} />
        </div>

        {/* Ticket Type Name (Only text, no inputs!) */}
        <span className="text-sm font-semibold text-slate-200 truncate">
          {ticket.name || (language === 'Vie' ? 'Vé chưa đặt tên' : 'Unnamed Ticket')}
        </span>
      </div>

      {/* Right controls: vertical three dots action menu */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (onActionClick) onActionClick(ticket.id);
        }}
        className="p-1.5 hover:bg-slate-800/80 text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer transition-colors shrink-0"
        title={language === 'Vie' ? 'Thao tác' : 'Actions'}
      >
        <Icon name="dots-vertical" size={16} />
      </button>
    </div>
  );
};

TicketTypeListItem.propTypes = {
  /** Ticket data object */
  ticket: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    name: PropTypes.string,
  }),
  /** Callback when clicking more actions button (⋮) */
  onActionClick: PropTypes.func,
  /** Translation language: 'Vie' | 'Eng' */
  language: PropTypes.oneOf(['Vie', 'Eng']),
  /** Extra class names */
  className: PropTypes.string,
};
