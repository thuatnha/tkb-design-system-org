import React from 'react';
import PropTypes from 'prop-types';

export const Avatar = ({ src, name = '', size = 'md', isMember = false, isArtist = false, className = '', ...props }) => {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  const badgeSizeClasses = {
    sm: 'w-4 h-4 -bottom-0.5 -right-0.5',
    md: 'w-5.5 h-5.5 -bottom-0.5 -right-0.5',
    lg: 'w-7 h-7 -bottom-1 -right-1',
  };

  const iconSizeClasses = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3.5 h-3.5',
    lg: 'w-4.5 h-4.5',
  };

  const borderStyle = isArtist 
    ? 'border-2 border-brand-500' 
    : isMember 
      ? 'border-[3px] border-[#FFB800]'
      : 'border border-slate-700/60';

  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : 'U';

  return (
    <div className={`relative inline-block shrink-0 rounded-full select-none ${sizeClasses[size] || sizeClasses.md} ${className}`} {...props}>
      <div
        className={`w-full h-full rounded-full flex items-center justify-center overflow-hidden bg-slate-800 text-slate-300 font-bold ${borderStyle}`}
      >
        {src ? (
          <img src={src} alt={name} className="w-full h-full object-cover" />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      {/* VIP Member Gold Diamond Gem Badge */}
      {isMember && (
        <span className={`absolute block rounded-full bg-gradient-to-tr from-[#D97706] via-[#FBBF24] to-[#FDE68A] flex items-center justify-center select-none shadow-md ${badgeSizeClasses[size] || badgeSizeClasses.md}`}>
          <svg className={`${iconSizeClasses[size] || iconSizeClasses.md} text-black`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3h12l4 6-10 13L2 9Z" />
            <path d="M11 3 8 9l4 13 4-13-3-6" />
            <path d="M2 9h20" />
          </svg>
        </span>
      )}

      {/* Artist tiny green badge */}
      {isArtist && (
        <span
          className="absolute -bottom-0.5 -right-0.5 block w-4 h-4 rounded-full bg-brand-500 border border-slate-950 flex items-center justify-center text-white select-none shadow-md"
        >
          <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
          </svg>
        </span>
      )}
    </div>
  );
};

Avatar.propTypes = {
  /** Image source URL */
  src: PropTypes.string,
  /** Alt name for fallback initials */
  name: PropTypes.string,
  /** Sizing variants */
  size: PropTypes.oneOf(['sm', 'md', 'lg']),
  /** Is user a standard community member? */
  isMember: PropTypes.bool,
  /** Is user the core artist/creator? */
  isArtist: PropTypes.bool,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
