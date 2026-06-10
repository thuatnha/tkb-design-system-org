import React from 'react';
import PropTypes from 'prop-types';
import { Button } from './Button';
import { Icon } from './Icon';

export const Header = ({
  title = 'Sự kiện của tôi',
  onCreateEvent,
  onMenuToggle,
  user = {},
  className = '',
  ...props
}) => {
  const { name = 'User Name', avatarUrl } = user;

  return (
    <header
      className={`flex items-center justify-between border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-md px-6 py-4 w-full select-none ${className}`}
      {...props}
    >
      {/* Title block with hamburger trigger on mobile */}
      <div className="flex items-center gap-3">
        {onMenuToggle && (
          <button
            type="button"
            onClick={onMenuToggle}
            className="p-1 text-slate-400 hover:text-slate-200 active:scale-95 transition-all md:hidden cursor-pointer"
          >
            <Icon name="bars" size={20} />
          </button>
        )}
        <h2 className="text-lg md:text-xl font-bold text-slate-100">{title}</h2>
      </div>

      {/* Toolbar actions block */}
      <div className="flex items-center gap-4.5">
        {/* Create Event Button */}
        {onCreateEvent && (
          <Button
            variant="brand"
            size="sm"
            onClick={onCreateEvent}
            className="flex items-center gap-1.5 shadow-lg shadow-brand-500/10 font-bold hover:shadow-brand-500/20"
          >
            <Icon name="plus" size={16} />
            <span>Tạo sự kiện</span>
          </Button>
        )}

        {/* User profile dropdown trigger */}
        <button
          type="button"
          onClick={() => alert(`Đang hiển thị menu tài khoản cho ${name}`)}
          className="flex items-center gap-2 group cursor-pointer focus:outline-none"
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={name}
              className="w-8 h-8 rounded-full border border-slate-700 hover:border-slate-500 transition-colors"
            />
          ) : (
            <div className="w-8 h-8 rounded-full border border-slate-700 bg-slate-800 text-slate-400 flex items-center justify-center hover:border-slate-500 transition-colors">
              <Icon name="person" size={16} />
            </div>
          )}
          <span className="text-xs font-semibold text-slate-400 group-hover:text-slate-200 transition-colors hidden sm:inline">
            {name}
          </span>
          <Icon name="chevron-down" size={12} className="text-slate-500" />
        </button>
      </div>
    </header>
  );
};

Header.propTypes = {
  /** Page category title string */
  title: PropTypes.string,
  /** Callback when Create Event action button is triggered */
  onCreateEvent: PropTypes.func,
  /** Callback when mobile hamburger menu is clicked */
  onMenuToggle: PropTypes.func,
  /** User details: { name, avatarUrl } */
  user: PropTypes.shape({
    name: PropTypes.string,
    avatarUrl: PropTypes.string,
  }),
  /** Custom extra styling classes */
  className: PropTypes.string,
};
