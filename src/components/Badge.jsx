import React from 'react';
import PropTypes from 'prop-types';

export const Badge = ({
  variant = 'filled',
  color = 'gray',
  label,
  children,
  className = '',
  ...props
}) => {
  // Color presets mapped to classes
  const colors = {
    green: {
      filled: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
      outline: 'border border-emerald-500 text-emerald-400',
      dot: 'bg-emerald-500',
    },
    brand: {
      filled: 'bg-brand-500/10 text-brand-400 border border-brand-500/20',
      outline: 'border border-brand-500 text-brand-400',
      dot: 'bg-brand-500',
    },
    gray: {
      filled: 'bg-slate-800 text-slate-300 border border-slate-700/50',
      outline: 'border border-slate-600 text-slate-300',
      dot: 'bg-slate-400',
    },
    yellow: {
      filled: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
      outline: 'border border-amber-500 text-amber-400',
      dot: 'bg-amber-500',
    },
    red: {
      filled: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
      outline: 'border border-rose-500 text-rose-400',
      dot: 'bg-rose-500',
    },
  };

  const selectedColor = colors[color] || colors.gray;

  if (variant === 'dot') {
    return (
      <div className={`inline-flex items-center gap-1.5 ${className}`} {...props}>
        <span className={`w-2 h-2 rounded-full ${selectedColor.dot}`} />
        <span className="text-sm font-medium text-slate-300">{children || label}</span>
      </div>
    );
  }

  const badgeClass = variant === 'outline' ? selectedColor.outline : selectedColor.filled;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1.0 rounded-full text-xs font-semibold select-none ${badgeClass} ${className}`}
      {...props}
    >
      {children || label}
    </span>
  );
};

Badge.propTypes = {
  /** Display type */
  variant: PropTypes.oneOf(['filled', 'outline', 'dot']),
  /** Color theme representing status */
  color: PropTypes.oneOf(['green', 'brand', 'gray', 'yellow', 'red']),
  /** Text content */
  label: PropTypes.string,
  /** React children */
  children: PropTypes.node,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
