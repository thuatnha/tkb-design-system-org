import React from 'react';
import PropTypes from 'prop-types';

export const Divider = ({
  orientation = 'horizontal',
  thickness = 'thin',
  className = '',
  children,
  ...props
}) => {
  const isHorizontal = orientation === 'horizontal';

  // Thickness settings
  const thicknesses = {
    thin: 'border-slate-800',
    medium: 'border-slate-700',
    thick: 'border-slate-600',
  };

  const borderClass = thicknesses[thickness] || thicknesses.thin;

  if (isHorizontal) {
    if (children) {
      return (
        <div className={`flex items-center w-full ${className}`} {...props}>
          <div className={`flex-grow border-t ${borderClass}`}></div>
          <span className="px-4 text-xs font-medium text-slate-500 uppercase tracking-wider select-none">
            {children}
          </span>
          <div className={`flex-grow border-t ${borderClass}`}></div>
        </div>
      );
    }
    return <hr className={`w-full border-t ${borderClass} ${className}`} {...props} />;
  }

  // Vertical orientation
  return (
    <div
      className={`inline-block self-stretch border-l h-auto ${borderClass} ${className}`}
      {...props}
    />
  );
};

Divider.propTypes = {
  /** Orientation of the line */
  orientation: PropTypes.oneOf(['horizontal', 'vertical']),
  /** Thickness variant */
  thickness: PropTypes.oneOf(['thin', 'medium', 'thick']),
  /** Additional CSS class names */
  className: PropTypes.string,
  /** Optional content/text centered inside horizontal divider */
  children: PropTypes.node,
};
