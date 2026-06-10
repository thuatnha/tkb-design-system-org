import React, { useRef } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';
import { Divider } from './Divider';

export const SearchInput = ({
  placeholder = 'Tìm kiếm...',
  value,
  onChange,
  onSearch,
  onClear,
  buttonText = 'Tìm kiếm',
  showButton = true,
  className = '',
  ...props
}) => {
  const inputRef = useRef(null);

  const handleSearchClick = () => {
    const searchVal = inputRef.current ? inputRef.current.value : '';
    if (onSearch) {
      onSearch(searchVal);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (onSearch) {
        onSearch(e.target.value);
      }
    }
  };

  const handleClear = (e) => {
    // Check if clear was clicked (native clear button in type="search")
    if (e.target.value === '') {
      if (onClear) {
        onClear();
      }
      if (onSearch) {
        onSearch('');
      }
    }
  };

  return (
    <div
      className={`flex items-center bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-1.5 focus-within:border-brand-500 focus-within:ring-1 focus-within:ring-brand-500 transition-all duration-300 max-w-md w-full gap-2.5 ${className}`}
      {...props}
    >
      {/* Search Icon Prefix */}
      <Icon name="magnifying-glass" size={18} className="text-slate-500" />

      {/* Search Input Field */}
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => {
          if (onChange) onChange(e);
          handleClear(e);
        }}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="flex-grow bg-transparent text-slate-200 text-sm outline-none placeholder-slate-500 w-full min-w-0 [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-cancel-button]:cursor-pointer"
      />

      {/* Suffix Search Button & Divider */}
      {showButton && (
        <>
          <Divider orientation="vertical" className="h-5 mx-1" />
          <button
            type="button"
            onClick={handleSearchClick}
            className="text-sm font-semibold text-slate-300 hover:text-brand-400 active:scale-98 transition-all duration-200 cursor-pointer select-none px-1"
          >
            {buttonText}
          </button>
        </>
      )}
    </div>
  );
};

SearchInput.propTypes = {
  /** Placeholder text for input */
  placeholder: PropTypes.string,
  /** Controlled value of the input */
  value: PropTypes.string,
  /** Callback on input change */
  onChange: PropTypes.func,
  /** Callback when search is triggered (Enter pressed or button clicked) */
  onSearch: PropTypes.func,
  /** Callback when search is cleared */
  onClear: PropTypes.func,
  /** Text on the search button */
  buttonText: PropTypes.string,
  /** Show or hide the right search button */
  showButton: PropTypes.bool,
  /** Custom extra styling classes */
  className: PropTypes.string,
};
