import React from 'react';
import PropTypes from 'prop-types';

/**
 * A highly interactive, premium Button component built with Tailwind CSS v4
 */
export const Button = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  label,
  children,
  onClick,
  className = '',
  ...props
}) => {
  // Base classes for the button
  const baseClasses = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-97 select-none';

  // Variant classes using Tailwind v4
  const variants = {
    primary: 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 shadow-md hover:shadow-lg hover:shadow-indigo-500/20 focus:ring-indigo-500 border border-transparent',
    secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-500 border border-transparent dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700',
    outline: 'border border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-indigo-500 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800/50',
    ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100',
    brand: 'bg-brand-500 text-white hover:bg-brand-600 shadow-md hover:shadow-brand-500/20 focus:ring-brand-500 border border-transparent',
    'brand-reverse': 'bg-white text-slate-950 hover:bg-slate-100 shadow-sm focus:ring-slate-400 border border-transparent',
  };

  // Size classes
  const sizes = {
    sm: 'px-3.5 py-2 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-base gap-2',
    lg: 'px-7 py-3.5 text-lg gap-2.5',
  };

  const variantClass = variants[variant] || variants.primary;
  const sizeClass = sizes[size] || sizes.md;

  return (
    <button
      type="button"
      disabled={disabled}
      className={`${baseClasses} ${variantClass} ${sizeClass} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children || label}
    </button>
  );
};

Button.propTypes = {
  /** Style variant of the button */
  variant: PropTypes.oneOf(['primary', 'secondary', 'outline', 'ghost', 'brand', 'brand-reverse']),
  /** Size variant of the button */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** Is the button disabled? */
  disabled: PropTypes.bool,
  /** Button content label (alternative to children) */
  label: PropTypes.string,
  /** Children node element */
  children: PropTypes.node,
  /** Click handler function */
  onClick: PropTypes.func,
  /** Optional custom class name */
  className: PropTypes.string,
};
