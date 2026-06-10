import React, { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

export const UploadBox = ({
  type = 'cover',
  value = '',
  onChange,
  label = 'Upload hình ảnh',
  helperText = 'Kích thước khuyên dùng',
  uploadButtonText = 'Chọn hình ảnh',
  className = '',
  ...props
}) => {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleContainerClick = () => {
    if (!value && !isUploading) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setIsUploading(true);
      // Simulate file upload delay
      setTimeout(() => {
        const previewUrl = URL.createObjectURL(file);
        if (onChange) onChange(previewUrl);
        setIsUploading(false);
      }, 800);
    }
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    if (onChange) onChange('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Determine container styling based on upload type
  const getContainerClasses = () => {
    switch (type) {
      case 'thumbnail':
        return 'aspect-[3/4] w-48 sm:w-52';
      case 'avatar':
        return 'w-32 h-32 rounded-full overflow-hidden';
      case 'cover':
      default:
        return 'aspect-video w-full';
    }
  };

  return (
    <div className={`flex flex-col gap-2.5 ${className}`} {...props}>
      {/* Form Label */}
      {label && (
        <span className="text-sm font-semibold text-slate-100">
          {label}
        </span>
      )}

      {/* Input hidden file */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Upload area box */}
      <div
        onClick={handleContainerClick}
        className={`relative flex flex-col items-center justify-center border-2 border-dashed border-slate-700 hover:border-brand-500 bg-slate-800/30 rounded-xl transition-all duration-300 select-none group
          ${value ? 'cursor-default' : 'cursor-pointer'}
          ${getContainerClasses()}`}
      >
        {isUploading ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-7 h-7 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs text-slate-500 font-medium">Uploading...</span>
          </div>
        ) : value ? (
          // Preview state
          <>
            <img
              src={value}
              alt="Upload preview"
              className="w-full h-full object-cover transition-transform duration-500"
            />
            {/* Hover actions overlay */}
            <div className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition-opacity duration-200">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-9 h-9 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-full flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                title="Thay đổi ảnh"
              >
                <Icon name="pencil-paper" size={15} />
              </button>
              <button
                type="button"
                onClick={handleRemove}
                className="w-9 h-9 bg-rose-950/80 hover:bg-rose-900 text-rose-400 rounded-full flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                title="Xóa ảnh"
              >
                <Icon name="trash" size={15} />
              </button>
            </div>
          </>
        ) : (
          // Empty upload trigger state
          <div className="flex flex-col items-center justify-center p-4 text-center gap-2.5">
            <div className="w-10 h-10 bg-slate-850 text-slate-400 group-hover:text-brand-400 rounded-full flex items-center justify-center border border-slate-800/60 shadow-inner group-hover:scale-105 transition-all duration-300">
              <Icon name="plus" size={18} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-brand-400 group-hover:text-brand-300">
                {uploadButtonText}
              </span>
              {helperText && (
                <span className="text-[10px] text-slate-500 font-medium whitespace-pre-line leading-normal">
                  {helperText}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

UploadBox.propTypes = {
  /** Sizing aspect format: 'thumbnail' (3:4), 'cover' (16:9), or 'avatar' (1:1 circular) */
  type: PropTypes.oneOf(['thumbnail', 'cover', 'avatar']),
  /** Preloaded image URL string */
  value: PropTypes.string,
  /** Callback triggered when image changes: onChange(previewUrl) */
  onChange: PropTypes.func,
  /** Form row label text */
  label: PropTypes.string,
  /** Size/rule helper text description */
  helperText: PropTypes.string,
  /** Inner trigger button/link text */
  uploadButtonText: PropTypes.string,
  /** Custom wrapper style class */
  className: PropTypes.string,
};
