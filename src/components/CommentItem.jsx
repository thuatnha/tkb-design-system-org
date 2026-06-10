import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { DropdownMenu } from './DropdownMenu';

export const CommentItem = ({
  comment,
  onLike,
  onReplySubmit,
  onAction,
  language = 'Vie',
  className = '',
}) => {
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');

  const handleLike = () => {
    if (onLike) {
      onLike(comment.id);
    }
  };

  const handleReplyClick = () => {
    setIsReplying(!isReplying);
  };

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    if (onReplySubmit) {
      onReplySubmit(comment.id, replyText);
    }
    setReplyText('');
    setIsReplying(false);
  };

  const handleActionClick = (actionId) => {
    if (onAction) {
      onAction(comment.id, actionId);
    }
  };

  const menuItems = [
    {
      label: language === 'Vie' ? 'Ghim bình luận' : 'Pin comment',
      icon: 'pin',
      onClick: () => handleActionClick('pin'),
    },
    {
      label: language === 'Vie' ? 'Ẩn bình luận' : 'Hide comment',
      icon: 'eye-slash',
      onClick: () => handleActionClick('hide'),
    },
    {
      label: language === 'Vie' ? 'Xoá bình luận' : 'Delete comment',
      icon: 'trash',
      variant: 'danger',
      onClick: () => handleActionClick('delete'),
    },
  ];

  return (
    <div className={`flex gap-3 text-slate-100 ${className}`}>
      {/* Avatar block */}
      <Avatar
        src={comment.authorAvatar}
        name={comment.authorName}
        isMember={comment.isMember}
        isArtist={comment.isArtist}
        size="sm"
      />

      {/* Comment content block */}
      <div className="flex-grow flex flex-col items-start min-w-0">
        {/* Comment Bubble containing Username, timestamp, badges, and text */}
        <div className="w-full bg-slate-800/40 border border-slate-800 rounded-2xl px-4.5 py-3 relative group">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-bold text-slate-100 truncate max-w-[150px]">
                {comment.authorName}
              </span>
              {comment.isArtist && (
                <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-3xs font-extrabold rounded-md uppercase tracking-wider scale-90 select-none">
                  {language === 'Vie' ? 'Nghệ sĩ' : 'Artist'}
                </span>
              )}
              {comment.isMember && !comment.isArtist && (
                <span className="px-1.5 py-0.5 bg-brand-500/10 text-brand-400 border border-brand-500/20 text-3xs font-extrabold rounded-md uppercase tracking-wider scale-90 select-none">
                  {language === 'Vie' ? 'Thành viên' : 'Member'}
                </span>
              )}
              <span className="text-3xs text-slate-500 select-none">{comment.createdAt}</span>
            </div>

            {/* Actions button (three-dot menu) */}
            <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <DropdownMenu items={menuItems} align="right" />
            </div>
          </div>

          {/* Comment body text */}
          <p className="text-xs text-slate-200 mt-1.5 leading-relaxed break-words whitespace-pre-wrap select-text">
            {comment.content}
          </p>
        </div>

        {/* Comment Action Footer (Like, Reply counts) */}
        <div className="flex items-center gap-4 mt-1.5 ml-2.5 text-3xs text-slate-500 font-semibold select-none">
          <button
            type="button"
            onClick={handleLike}
            className={`flex items-center gap-1 hover:text-slate-300 transition-colors cursor-pointer ${
              comment.isLiked ? 'text-rose-500 hover:text-rose-400' : ''
            }`}
          >
            <Icon name="heart" size={12} className={comment.isLiked ? 'fill-rose-500 text-rose-500' : 'text-slate-500'} />
            <span>{comment.likesCount || 0}</span>
          </button>

          <button
            type="button"
            onClick={handleReplyClick}
            className="hover:text-slate-300 cursor-pointer active:scale-95 transition-all"
          >
            {language === 'Vie' ? 'Trả lời' : 'Reply'}
          </button>
        </div>

        {/* Inline Reply input field */}
        {isReplying && (
          <form onSubmit={handleSendReply} className="w-full flex gap-3 mt-3 animate-fadeIn">
            {/* Input has white background, dark text */}
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={language === 'Vie' ? 'Viết phản hồi...' : 'Write a reply...'}
              className="flex-grow bg-white text-slate-900 placeholder-slate-400 border border-slate-300 rounded-xl px-4 py-2 text-xs focus:outline-hidden focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
              autoFocus
            />
            <button
              type="submit"
              className="px-4 py-2 bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              {language === 'Vie' ? 'Gửi' : 'Send'}
            </button>
          </form>
        )}

        {/* Recursive Sub-replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="w-full mt-3.5 pl-3 border-l-2 border-slate-850 space-y-4">
            {comment.replies.map((reply) => (
              <CommentItem
                key={reply.id}
                comment={reply}
                onLike={onLike}
                onReplySubmit={onReplySubmit}
                onAction={onAction}
                language={language}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

CommentItem.propTypes = {
  comment: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    authorName: PropTypes.string.isRequired,
    authorAvatar: PropTypes.string,
    isMember: PropTypes.bool,
    isArtist: PropTypes.bool,
    content: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    likesCount: PropTypes.number,
    isLiked: PropTypes.bool,
    replies: PropTypes.array,
  }).isRequired,
  onLike: PropTypes.func,
  onReplySubmit: PropTypes.func,
  onAction: PropTypes.func,
  language: PropTypes.oneOf(['Vie', 'Eng']),
  className: PropTypes.string,
};
