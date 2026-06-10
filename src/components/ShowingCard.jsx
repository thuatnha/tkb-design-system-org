import React from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';
import { Badge } from './Badge';
import { TicketTypeListItem } from './TicketTypeListItem';

const TRANSLATIONS = {
  Vie: {
    showingTitle: 'Suất diễn',
    unconfigured: 'Chưa cấu hình',
    dateLabel: 'Ngày diễn (*)',
    datePlaceholder: 'Chọn ngày diễn',
    startTimeLabel: 'Giờ bắt đầu (*)',
    endTimeLabel: 'Giờ kết thúc (*)',
    copyLabel: 'Sao chép loại vé từ',
    copyDefault: 'Chọn suất diễn...',
    ticketTypesTitle: 'Loại vé',
    addTicketBtn: 'Tạo loại vé mới',
    deleteShowTooltip: 'Xóa suất diễn này',
    ticketBadgeCount: 'loại vé',
    ticketNamePrompt: 'Nhập tên loại vé:',
  },
  Eng: {
    showingTitle: 'Showtime',
    unconfigured: 'Unconfigured',
    dateLabel: 'Show Date (*)',
    datePlaceholder: 'Select date',
    startTimeLabel: 'Start Time (*)',
    endTimeLabel: 'End Time (*)',
    copyLabel: 'Copy ticket types from',
    copyDefault: 'Select showtime...',
    ticketTypesTitle: 'Ticket Types',
    addTicketBtn: 'Create new ticket type',
    deleteShowTooltip: 'Delete this showtime',
    ticketBadgeCount: 'tickets',
    ticketNamePrompt: 'Enter ticket name:',
  }
};

export const ShowingCard = ({
  showing = { id: '', date: '', startTime: '', endTime: '', ticketTypes: [] },
  showingIndex = 0,
  allShowings = [],
  isExpanded = true,
  onToggleExpand,
  onChange,
  onDelete,
  language = 'Vie',
  className = '',
  ...props
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.Vie;

  // Helper to format title
  const getHeaderTitle = () => {
    const showNum = showingIndex + 1;
    const dateStr = showing.date ? formatDate(showing.date) : '';
    const timeStr = showing.startTime ? `${showing.startTime}` : '';
    const endStr = showing.endTime ? ` - ${showing.endTime}` : '';
    
    const details = [dateStr, timeStr ? `${timeStr}${endStr}` : ''].filter(Boolean).join(' | ');
    return `${t.showingTitle} ${showNum}${details ? `: ${details}` : ` (${t.unconfigured})`}`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return dateString;
      return date.toLocaleDateString(language === 'Vie' ? 'vi-VN' : 'en-US', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch {
      return dateString;
    }
  };

  const handleFieldChange = (field, value) => {
    if (onChange) {
      onChange(showing.id, { ...showing, [field]: value });
    }
  };

  const handleAddTicket = () => {
    const defaultName = `Vip ${showing.ticketTypes.length + 1}`;
    const name = prompt(t.ticketNamePrompt, defaultName);
    if (name === null) return; // cancelled
    const finalName = name.trim() || defaultName;
    
    const newTicket = {
      id: `ticket_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: finalName,
    };
    handleFieldChange('ticketTypes', [...showing.ticketTypes, newTicket]);
  };

  const handleCopyTickets = (fromShowingId) => {
    if (!fromShowingId) return;
    const sourceShowing = allShowings.find((s) => s.id === fromShowingId);
    if (sourceShowing) {
      // Clone ticket types and assign new unique IDs
      const copiedTickets = sourceShowing.ticketTypes.map((t) => ({
        id: `ticket_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: t.name,
      }));
      handleFieldChange('ticketTypes', copiedTickets);
    }
  };

  const handleTicketAction = (ticketId) => {
    const choice = confirm(
      language === 'Vie' 
        ? 'Bạn muốn xóa loại vé này?' 
        : 'Do you want to delete this ticket type?'
    );
    if (choice) {
      const updatedTickets = showing.ticketTypes.filter((t) => t.id !== ticketId);
      handleFieldChange('ticketTypes', updatedTickets);
    }
  };

  // Filter other showings for copy options
  const otherShowings = allShowings.filter((s) => s.id !== showing.id);

  return (
    <div
      className={`bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-all duration-300 ${className}`}
      {...props}
    >
      {/* 1. HEADER (Toggle trigger & Title) */}
      <div 
        className="flex items-center justify-between p-4 bg-slate-900/60 border-b border-slate-800/50 cursor-pointer select-none hover:bg-slate-900/90 transition-colors"
        onClick={onToggleExpand}
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-slate-100 font-bold text-sm sm:text-base truncate">
            {getHeaderTitle()}
          </span>
          <Badge color="brand" variant="filled" className="shrink-0">
            {showing.ticketTypes.length} {t.ticketBadgeCount}
          </Badge>
        </div>

        <div className="flex items-center gap-2 shrink-0" onClick={(e) => e.stopPropagation()}>
          {/* Delete Entire Showing Button */}
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="p-2 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg cursor-pointer transition-colors"
              title={t.deleteShowTooltip}
            >
              <Icon name="trash" size={16} />
            </button>
          )}

          {/* Toggle Accordion Button */}
          <button
            type="button"
            onClick={onToggleExpand}
            className="p-2 text-slate-400 hover:text-slate-200 rounded-lg cursor-pointer transition-transform"
          >
            <Icon 
              name="chevron-down" 
              size={16} 
              className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} 
            />
          </button>
        </div>
      </div>

      {/* 2. BODY (Form settings and ticket lists) */}
      <div 
        className={`transition-all duration-300 ease-in-out ${
          isExpanded ? 'max-h-[3000px] opacity-100 p-5 sm:p-6' : 'max-h-0 opacity-0 overflow-hidden pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-5">
          {/* Show Date, Start time, End time Inputs Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Show Date */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-100">
                {t.dateLabel}
              </label>
              <input
                type="date"
                value={showing.date}
                onChange={(e) => handleFieldChange('date', e.target.value)}
                className="bg-white border border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 rounded-lg p-2.5 text-sm text-slate-900 outline-none hover:border-slate-400 cursor-pointer w-full transition-all"
              />
            </div>

            {/* Start Time */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-100">
                {t.startTimeLabel}
              </label>
              <input
                type="time"
                value={showing.startTime}
                onChange={(e) => handleFieldChange('startTime', e.target.value)}
                className="bg-white border border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 rounded-lg p-2.5 text-sm text-slate-900 outline-none hover:border-slate-400 cursor-pointer w-full transition-all"
              />
            </div>

            {/* End Time */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-100">
                {t.endTimeLabel}
              </label>
              <input
                type="time"
                value={showing.endTime}
                onChange={(e) => handleFieldChange('endTime', e.target.value)}
                className="bg-white border border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 rounded-lg p-2.5 text-sm text-slate-900 outline-none hover:border-slate-400 cursor-pointer w-full transition-all"
              />
            </div>
          </div>

          {/* Ticket types list section */}
          <div className="flex flex-col gap-3 mt-2">
            {/* Header: "Loại vé" on the left, "Sao chép loại vé từ" dropdown on the right */}
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-bold text-slate-100">
                {t.ticketTypesTitle}
              </h4>
              
              {otherShowings.length > 0 && (
                <div className="relative group shrink-0">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-transparent text-slate-300 hover:text-slate-100 text-xs font-bold rounded-lg cursor-pointer transition-colors border border-transparent hover:border-slate-800">
                    <Icon name="copy" size={14} />
                    <span>{t.copyLabel}</span>
                    <Icon name="chevron-down" size={12} className="opacity-80" />
                  </div>
                  {/* Invisible native select dropdown positioned over custom button */}
                  <select
                    onChange={(e) => {
                      handleCopyTickets(e.target.value);
                      e.target.value = ''; // Reset select value
                    }}
                    defaultValue=""
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  >
                    <option value="" disabled>{t.copyDefault}</option>
                    {otherShowings.map((s, idx) => {
                      const sDate = s.date ? formatDate(s.date) : '';
                      const sTime = s.startTime ? ` (${s.startTime})` : '';
                      return (
                        <option key={s.id} value={s.id}>
                          {t.showingTitle} {idx + 1}{sDate ? `: ${sDate}${sTime}` : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>
              )}
            </div>

            {/* List items */}
            {showing.ticketTypes.length > 0 ? (
              <div className="flex flex-col gap-2.5">
                {showing.ticketTypes.map((ticket) => (
                  <TicketTypeListItem
                    key={ticket.id}
                    ticket={ticket}
                    language={language}
                    onActionClick={handleTicketAction}
                  />
                ))}
              </div>
            ) : (
              <div className="py-6 border border-dashed border-slate-800 rounded-xl flex items-center justify-center text-xs text-slate-500">
                {language === 'Vie' ? 'Chưa có loại vé nào' : 'No ticket types created yet'}
              </div>
            )}

            {/* Create new ticket type button */}
            <button
              type="button"
              onClick={handleAddTicket}
              className="mt-1 flex items-center justify-center gap-1.5 py-2.5 border border-dashed border-brand-500/40 hover:border-brand-500 text-brand-500 hover:text-brand-400 bg-brand-500/5 hover:bg-brand-500/10 rounded-xl cursor-pointer text-xs font-bold select-none transition-all duration-300 active:scale-[0.99]"
            >
              <Icon name="plus" size={14} />
              {t.addTicketBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

ShowingCard.propTypes = {
  /** Showtime object containing date, time and tickets configuration */
  showing: PropTypes.shape({
    id: PropTypes.string.isRequired,
    date: PropTypes.string,
    startTime: PropTypes.string,
    endTime: PropTypes.string,
    ticketTypes: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.string.isRequired,
        name: PropTypes.string,
      })
    ).isRequired,
  }),
  /** Index of showing in list */
  showingIndex: PropTypes.number,
  /** List of all showing configurations (used to copy/clone ticket settings) */
  allShowings: PropTypes.array,
  /** Expansion accordion trigger boolean */
  isExpanded: PropTypes.bool,
  /** Toggle collapse/expansion callback */
  onToggleExpand: PropTypes.func,
  /** Change callback on values */
  onChange: PropTypes.func,
  /** Delete callback for whole showtime */
  onDelete: PropTypes.func,
  /** Language configuration code: 'Vie' | 'Eng' */
  language: PropTypes.oneOf(['Vie', 'Eng']),
  /** Extra class styles */
  className: PropTypes.string,
};
