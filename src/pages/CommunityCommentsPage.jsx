import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { Icon } from '../components/Icon';
import { Avatar } from '../components/Avatar';
import { FilterDropdown } from '../components/FilterDropdown';

// Mock Comments Data
const INITIAL_COMMENTS = [
  {
    id: 1,
    postId: 1,
    authorName: 'Nguyễn Văn A',
    authorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80',
    isMember: false,
    isArtist: false,
    content: 'Album quá đỉnh! Mong anh sớm về Việt Nam biểu diễn 🔥',
    createdAt: '2 giờ',
    likesCount: 14,
    isLiked: true,
    postPrivacy: 'public',
    postThumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80',
    isVideo: true,
    videoDuration: '01:00',
    isHidden: false,
    replies: [
      {
        id: 11,
        authorName: 'G-Dragon',
        authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
        isMember: false,
        isArtist: true,
        content: 'Cám ơn',
        createdAt: '2 giờ',
        likesCount: 1,
        isLiked: true,
        replies: [],
      }
    ],
  },
  {
    id: 2,
    postId: 1,
    authorName: 'Nguyễn Văn A',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    isMember: true,
    isArtist: false,
    content: 'Album quá đỉnh! Mong anh sớm về Việt Nam biểu diễn 🔥',
    createdAt: '2 giờ',
    likesCount: 14,
    isLiked: true,
    postPrivacy: 'public',
    postThumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=150&q=80',
    isVideo: false,
    isHidden: false,
    replies: [],
  },
  {
    id: 3,
    postId: 1,
    authorName: 'Nguyễn Văn A',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    isMember: true,
    isArtist: false,
    content: 'Album quá đỉnh! Mong anh sớm về Việt Nam biểu diễn 🔥',
    createdAt: '2 giờ',
    likesCount: 14,
    isLiked: false,
    postPrivacy: 'public',
    postThumbnail: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=150&q=80',
    isVideo: false,
    isHidden: false,
    replies: [],
  },
  {
    id: 4,
    postId: 2,
    authorName: 'Nguyễn Văn D',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    isMember: true,
    isArtist: false,
    content: 'Album quá đỉnh! Mong anh sớm về Việt Nam biểu diễn 🔥',
    createdAt: '2 giờ',
    likesCount: 14,
    isLiked: false,
    postPrivacy: 'public',
    postThumbnail: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=150&q=80',
    isVideo: false,
    isHidden: false,
    replies: [],
  },
  {
    id: 5,
    postId: 3,
    authorName: 'Nguyễn Văn E',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    isMember: true,
    isArtist: false,
    content: 'Album quá đỉnh! Mong anh sớm về Việt Nam biểu diễn 🔥',
    createdAt: '2 giờ',
    likesCount: 14,
    isLiked: false,
    postPrivacy: 'members',
    postThumbnail: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=150&q=80',
    isVideo: false,
    isHidden: false,
    replies: [],
  }
];

// Helper CommentCard component
const CommentCard = ({
  comment,
  onLike,
  onReplySubmit,
  onAction,
  language = 'Vie',
  showPostPreview = true,
  isReplyItem = false,
}) => {
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [showReplies, setShowReplies] = useState(comment.replies && comment.replies.length > 0);

  const handleLike = () => {
    if (onLike) onLike(comment.id);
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

  const containerClasses = isReplyItem
    ? 'bg-transparent border-none p-0 mt-4 flex items-start justify-between gap-4 select-none'
    : 'bg-[#27272A]/40 border border-white/5 rounded-2xl p-5 flex items-start justify-between gap-4 select-none';

  return (
    <div className={containerClasses}>
      {/* Left block: Avatar + Details + Content + Actions */}
      <div className="flex gap-4 flex-grow min-w-0">
        <Avatar
          src={comment.authorAvatar}
          name={comment.authorName}
          isMember={comment.isMember}
          isArtist={comment.isArtist}
          size="md"
        />
        <div className="flex-grow min-w-0 flex flex-col">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-sm font-bold text-white leading-none">
              {comment.authorName}
            </span>
            {comment.isArtist && (
              <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-brand-500 text-white shrink-0 shadow-sm select-none">
                <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={4}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </span>
            )}
            <span className="text-slate-500 font-semibold">•</span>
            <span className="text-xs text-slate-400 font-medium leading-none">
              {comment.createdAt}
            </span>
          </div>

          <p className="text-sm text-slate-200 mt-2 leading-relaxed break-words select-text">
            {comment.content}
          </p>

          {/* Action Row */}
          <div className="flex items-center gap-4 mt-3.5 text-xs text-slate-400 font-semibold select-none flex-wrap">
            {/* React icon with Active / Inactive states */}
            <button
              type="button"
              onClick={handleLike}
              className={`flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer ${
                comment.isLiked ? 'text-brand-500' : ''
              }`}
            >
              {comment.isLiked ? (
                <Icon name="heart" size={14} fill="currentColor" className="text-brand-500" strokeWidth={0} />
              ) : (
                <Icon name="heart" size={14} className="text-slate-400" />
              )}
              <span>{comment.likesCount || 0}</span>
            </button>

            {/* Reply trigger */}
            <button
              type="button"
              onClick={handleReplyClick}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {language === 'Vie' ? 'Trả lời' : 'Reply'}
            </button>

            {/* Show replies count / chevron */}
            {comment.replies && comment.replies.length > 0 && (
              <button
                type="button"
                onClick={() => setShowReplies(!showReplies)}
                className="flex items-center gap-1 hover:text-white cursor-pointer transition-colors"
              >
                <span>
                  {showReplies
                    ? (language === 'Vie' ? 'Ẩn câu trả lời' : 'Hiện câu trả lời')
                    : (language === 'Vie' ? 'Hiện câu trả lời' : 'Show replies')}
                </span>
                <Icon
                  name="chevron-down"
                  size={10}
                  className={`transform transition-transform duration-200 ${showReplies ? 'rotate-180' : ''}`}
                />
              </button>
            )}

            {/* Hide button */}
            <button
              type="button"
              onClick={() => handleActionClick('hide')}
              className="hover:text-white cursor-pointer transition-colors"
            >
              {language === 'Vie' ? (comment.isHidden ? 'Hiện' : 'Ẩn') : (comment.isHidden ? 'Show' : 'Hide')}
            </button>
          </div>

          {/* Inline Reply input */}
          {isReplying && (
            <form onSubmit={handleSendReply} className="relative w-full mt-3 animate-fadeIn">
              <textarea
                value={replyText}
                onChange={(e) => setReplyText(e.target.value.slice(0, 100))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendReply(e);
                  }
                }}
                placeholder={language === 'Vie' ? 'Trả lời bình luận' : 'Reply to comment'}
                className="w-full bg-white text-slate-900 placeholder-slate-400 border border-slate-200 rounded-lg p-3 pr-16 text-xs h-12 resize-none focus:outline-hidden focus:ring-2 focus:ring-brand-500/20 shadow-inner"
                autoFocus
              />
              <div className="absolute bottom-2.5 right-3 text-[10px] text-slate-400 font-medium select-none">
                ({replyText.length}/100)
              </div>
            </form>
          )}

          {/* Sub-replies tree */}
          {showReplies && comment.replies && comment.replies.length > 0 && (
            <div className="w-full mt-4 pl-4 border-l border-white/10 space-y-4">
              {comment.replies.map((reply) => (
                <CommentCard
                  key={reply.id}
                  comment={reply}
                  onLike={onLike}
                  onReplySubmit={onReplySubmit}
                  onAction={onAction}
                  language={language}
                  showPostPreview={false}
                  isReplyItem={true}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right block: Parent Post Preview */}
      {showPostPreview && comment.postThumbnail && (
        <div className="relative shrink-0 w-28 h-18 rounded-lg overflow-hidden border border-white/10 bg-slate-950 self-start">
          <img src={comment.postThumbnail} alt="Post preview" className="w-full h-full object-cover" />
          {comment.isVideo && (
            <div className="absolute bottom-1 right-1 bg-black/75 text-[10px] text-white font-mono px-1 py-0.5 rounded leading-none select-none">
              {comment.videoDuration || '01:00'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

CommentCard.propTypes = {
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
    postPrivacy: PropTypes.string,
    postThumbnail: PropTypes.string,
    isVideo: PropTypes.bool,
    videoDuration: PropTypes.string,
    isHidden: PropTypes.bool,
    replies: PropTypes.array,
  }).isRequired,
  onLike: PropTypes.func,
  onReplySubmit: PropTypes.func,
  onAction: PropTypes.func,
  language: PropTypes.string,
  showPostPreview: PropTypes.bool,
  isReplyItem: PropTypes.bool,
};

export const CommunityCommentsPage = ({
  language = 'Vie',
  selectedPost = null,
  onBackToPosts,
}) => {
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [newCommentText, setNewCommentText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [filterType, setFilterType] = useState('all'); // 'all' | 'unreplied' | 'replied' | 'hidden'
  const [privacyFilter, setPrivacyFilter] = useState('all'); // 'all' | 'members' | 'non-members'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'oldest'
  const [dateFilter, setDateFilter] = useState('all'); // 'all' | 'today' | 'week'

  // Options lists for Filters
  const statusOptions = useMemo(() => [
    { label: language === 'Vie' ? 'Tất cả bình luận' : 'All comments', value: 'all' },
    { label: language === 'Vie' ? 'Chưa trả lời' : 'Unreplied', value: 'unreplied' },
    { label: language === 'Vie' ? 'Đã trả lời' : 'Replied', value: 'replied' },
    { label: language === 'Vie' ? 'Đã ẩn' : 'Hidden', value: 'hidden' },
  ], [language]);

  const membershipOptions = useMemo(() => [
    { label: language === 'Vie' ? 'Mọi người' : 'Everyone', value: 'all' },
    { label: language === 'Vie' ? 'Thành viên' : 'Members', value: 'members' },
    { label: language === 'Vie' ? 'Không phải thành viên' : 'Non-members', value: 'non-members' },
  ], [language]);

  const sortOptions = useMemo(() => [
    { label: language === 'Vie' ? 'Sắp xếp theo bình luận mới nhất' : 'Sort by newest', value: 'newest' },
    { label: language === 'Vie' ? 'Sắp xếp theo bình luận cũ nhất' : 'Sort by oldest', value: 'oldest' },
  ], [language]);

  const dateOptions = useMemo(() => [
    { label: language === 'Vie' ? 'Ngày bình luận' : 'Date comments', value: 'all' },
    { label: language === 'Vie' ? 'Hôm nay' : 'Today', value: 'today' },
    { label: language === 'Vie' ? 'Tuần này' : 'This week', value: 'week' },
  ], [language]);

  // Add Comment under specific post (Detail view mode)
  const handleAddNewComment = (e) => {
    if (e) e.preventDefault();
    if (!newCommentText.trim()) return;

    const newComment = {
      id: Date.now(),
      postId: selectedPost ? selectedPost.id : 1,
      authorName: 'Nguyễn Văn Thuật',
      authorAvatar: '',
      isMember: false,
      isArtist: false,
      content: newCommentText,
      createdAt: language === 'Vie' ? 'Vừa xong' : 'Just now',
      likesCount: 0,
      isLiked: false,
      postPrivacy: selectedPost ? selectedPost.privacy : 'public',
      postThumbnail: selectedPost ? selectedPost.image : null,
      isVideo: false,
      isHidden: false,
      replies: [],
    };

    setComments([newComment, ...comments]);
    setNewCommentText('');
  };

  // Reply submit handler
  const handleReplySubmit = (commentId, replyText) => {
    const addReplyRecursively = (list) => {
      return list.map((item) => {
        if (item.id === commentId) {
          const newReply = {
            id: Date.now(),
            authorName: 'Nguyễn Văn Thuật',
            authorAvatar: '',
            isMember: false,
            isArtist: false,
            content: replyText,
            createdAt: language === 'Vie' ? 'Vừa xong' : 'Just now',
            likesCount: 0,
            isLiked: false,
            replies: [],
          };
          return { ...item, replies: [...item.replies, newReply] };
        }
        if (item.replies && item.replies.length > 0) {
          return { ...item, replies: addReplyRecursively(item.replies) };
        }
        return item;
      });
    };

    setComments(addReplyRecursively(comments));
  };

  // Like comment handler
  const handleLikeComment = (commentId) => {
    const toggleLikeRecursively = (list) => {
      return list.map((item) => {
        if (item.id === commentId) {
          const nextIsLiked = !item.isLiked;
          const nextLikesCount = nextIsLiked ? (item.likesCount || 0) + 1 : Math.max(0, (item.likesCount || 1) - 1);
          return { ...item, isLiked: nextIsLiked, likesCount: nextLikesCount };
        }
        if (item.replies && item.replies.length > 0) {
          return { ...item, replies: toggleLikeRecursively(item.replies) };
        }
        return item;
      });
    };

    setComments(toggleLikeRecursively(comments));
  };

  // Action comment handler (Supports hidden toggle state)
  const handleActionComment = (commentId, actionId) => {
    if (actionId === 'delete') {
      const deleteRecursively = (list) => {
        return list
          .filter((item) => item.id !== commentId)
          .map((item) => {
            if (item.replies && item.replies.length > 0) {
              return { ...item, replies: deleteRecursively(item.replies) };
            }
            return item;
          });
      };
      setComments(deleteRecursively(comments));
      alert(language === 'Vie' ? 'Đã xoá bình luận!' : 'Comment deleted!');
    } else if (actionId === 'hide') {
      const toggleHideRecursively = (list) => {
        return list.map((item) => {
          if (item.id === commentId) {
            return { ...item, isHidden: !item.isHidden };
          }
          if (item.replies && item.replies.length > 0) {
            return { ...item, replies: toggleHideRecursively(item.replies) };
          }
          return item;
        });
      };
      setComments(toggleHideRecursively(comments));
      alert(language === 'Vie' ? 'Đã cập nhật ẩn bình luận!' : 'Comment hidden state updated!');
    } else if (actionId === 'pin') {
      alert(language === 'Vie' ? 'Đã ghim bình luận lên đầu!' : 'Comment pinned to top!');
    }
  };

  // Filter and Sort comments logic
  const filteredComments = useMemo(() => {
    let result = comments;
    
    // Filter by specific post if in detail view
    if (selectedPost) {
      result = result.filter(c => c.postId === selectedPost.id);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        c => c.content.toLowerCase().includes(query) || c.authorName.toLowerCase().includes(query)
      );
    }

    // Filter by status (Tất cả, Chưa trả lời, Đã trả lời, Đã ẩn)
    if (filterType === 'unreplied') {
      result = result.filter(c => !c.replies || c.replies.length === 0);
    } else if (filterType === 'replied') {
      result = result.filter(c => c.replies && c.replies.length > 0);
    } else if (filterType === 'hidden') {
      result = result.filter(c => c.isHidden === true);
    }

    // By default, do not show hidden comments unless specifically filtering by "Đã ẩn"
    if (filterType !== 'hidden') {
      result = result.filter(c => c.isHidden !== true);
    }

    // Filter by membership
    if (privacyFilter === 'members') {
      result = result.filter(c => c.isMember === true);
    } else if (privacyFilter === 'non-members') {
      result = result.filter(c => c.isMember === false);
    }

    // Sort comments by date
    if (sortBy === 'oldest') {
      result = [...result].reverse();
    }

    return result;
  }, [comments, selectedPost, searchQuery, filterType, privacyFilter, sortBy]);

  return (
    <div className="flex-grow p-6 overflow-y-auto space-y-6 flex flex-col bg-slate-950 text-slate-100 select-none">
      {/* Top Back Navigation Bar - Only shown in detail view */}
      {selectedPost && onBackToPosts ? (
        <button
          type="button"
          onClick={onBackToPosts}
          className="w-full flex items-center gap-2 py-3 px-4 bg-[#181a1f] hover:bg-slate-900/60 text-slate-200 text-sm font-semibold rounded-lg border border-white/5 transition-colors cursor-pointer select-none self-start shrink-0 active:scale-[0.99] animate-fadeIn"
        >
          <Icon name="arrow-left" size={16} />
          <span>{language === 'Vie' ? 'Quay lại bình luận' : 'Back to comments'}</span>
        </button>
      ) : (
        /* Mode 1 Header (only shown in global comments feed) */
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-slate-100 leading-none">
            {language === 'Vie' ? 'Bình luận' : 'Comments'}
          </h2>
          <span className="text-xs text-slate-400 mt-1">
            {language === 'Vie' ? 'Quản lý bình luận từ cộng đồng' : 'Manage comments from community'}
          </span>
        </div>
      )}

      {/* Original Post card with inline Textarea (Mode 2 only) */}
      {selectedPost && (
        <div className="bg-[#27272A]/40 border border-white/5 rounded-2xl p-5 flex flex-col md:flex-row gap-5 shadow-xl select-none animate-fadeIn">
          {/* Left side: Post image preview */}
          <div className="w-full md:w-[35%] aspect-video md:aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shrink-0 bg-slate-950">
            <img src={selectedPost.image} alt="Post preview" className="w-full h-full object-cover" />
          </div>

          {/* Right side: Post content + Info + Counters + Textarea */}
          <div className="flex-grow flex flex-col justify-between gap-3 min-w-0">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-white leading-relaxed break-words select-text">
                {selectedPost.content}
              </h3>
              
              {/* Date & Privacy */}
              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <span>{selectedPost.createdAt}</span>
                <span>•</span>
                <Icon name={selectedPost.privacy === 'public' ? 'globe' : 'lock'} size={14} className="text-slate-400" />
              </div>

              {/* React & Comment Counts */}
              <div className="flex items-center gap-4 text-xs font-semibold text-slate-350">
                <div className="flex items-center gap-1.5">
                  <Icon name="heart" size={14} className="text-slate-400" />
                  <span>{selectedPost.reactCount}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Icon name="chat-bubble" size={14} className="text-slate-400" />
                  <span>{selectedPost.commentCount}</span>
                </div>
              </div>
            </div>

            {/* Embedded comment input form */}
            <div className="relative w-full mt-2">
              <textarea
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value.slice(0, 100))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAddNewComment();
                  }
                }}
                placeholder={language === 'Vie' ? 'Viết bình luận dưới bài đăng' : 'Write a comment under the post'}
                className="w-full bg-white text-slate-900 placeholder-slate-400 border border-slate-200 rounded-lg p-3 pr-16 text-xs h-16 resize-none focus:outline-hidden focus:ring-2 focus:ring-brand-500/20 shadow-inner"
              />
              <div className="absolute bottom-2.5 right-3 text-[10px] text-slate-400 font-medium select-none">
                ({newCommentText.length}/100)
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Filter toolbar block with Figma FilterDropdown components */}
      <div className="flex flex-col gap-4">
        {/* Search input (Full width white background) */}
        <div className="w-full relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'Vie' ? 'Tìm kiếm bình luận hoặc tên người dùng' : 'Search comments or usernames'}
            className="w-full bg-white text-slate-900 placeholder-slate-400 pl-11 pr-10 py-3.5 rounded-2xl text-sm outline-hidden focus:ring-2 focus:ring-brand-500/20 transition-all border border-slate-200"
          />
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <Icon name="magnifying-glass" size={16} />
          </div>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <Icon name="close" size={14} />
            </button>
          )}
        </div>

        {/* Filter dropdown selectors row (Right Aligned) */}
        <div className="flex flex-wrap justify-end items-center gap-3 w-full">
          {/* Dropdown 1: Category Status */}
          <FilterDropdown
            options={statusOptions}
            value={filterType}
            onChange={setFilterType}
            defaultValue="all"
            minWidth="140px"
          />

          {/* Dropdown 2: Audience Privacy */}
          <FilterDropdown
            options={membershipOptions}
            value={privacyFilter}
            onChange={setPrivacyFilter}
            defaultValue="all"
            minWidth="120px"
          />

          {/* Dropdown 3: Sorting Type (Show only when post is selected / Mode 2) */}
          {selectedPost && (
            <FilterDropdown
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              defaultValue="newest"
              minWidth="240px"
              className="animate-fadeIn"
            />
          )}

          {/* Dropdown 4: Date Sorting */}
          <FilterDropdown
            options={dateOptions}
            value={dateFilter}
            onChange={setDateFilter}
            defaultValue="all"
            minWidth="120px"
          />
        </div>
      </div>

      {/* Comments list cards */}
      {filteredComments.length > 0 ? (
        <div className="flex-grow flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {filteredComments.map((comment) => (
              <CommentCard
                key={comment.id}
                comment={comment}
                onLike={handleLikeComment}
                onReplySubmit={handleReplySubmit}
                onAction={handleActionComment}
                language={language}
                showPostPreview={!selectedPost}
              />
            ))}
          </div>

          {/* Custom Figma-style Pagination Bar */}
          <div className="flex justify-center items-center gap-2 p-5 border-t border-white/10 mt-auto select-none flex-wrap">
            <button
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-slate-700 bg-slate-900 text-slate-400 hover:text-white cursor-pointer transition-colors"
            >
              <Icon name="chevron-left" size={14} />
            </button>

            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-md font-bold text-xs cursor-pointer transition-colors ${
                currentPage === 1
                  ? 'bg-brand-500 text-white'
                  : 'border border-brand-500/30 bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              1
            </button>

            <span className="text-brand-500 font-extrabold text-sm px-1">...</span>

            {[10, 11, 12, 13, 14, 15, 16, 17, 18].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`inline-flex items-center justify-center w-8 h-8 rounded-md font-medium text-xs cursor-pointer transition-colors ${
                  currentPage === page
                    ? 'bg-brand-500 text-white'
                    : 'border border-brand-500/30 bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {page}
              </button>
            ))}

            <span className="text-brand-500 font-extrabold text-sm px-1">...</span>

            <button
              type="button"
              onClick={() => setCurrentPage(100)}
              className={`inline-flex items-center justify-center w-9 h-8 rounded-md font-medium text-xs cursor-pointer transition-colors ${
                currentPage === 100
                  ? 'bg-brand-500 text-white'
                  : 'border border-brand-500/30 bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              100
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-slate-700 bg-slate-900 text-slate-400 hover:text-white cursor-pointer transition-colors"
            >
              <Icon name="chevron-right" size={14} />
            </button>
          </div>
        </div>
      ) : (
        // Empty state view
        <div className="flex flex-col items-center justify-center p-16 bg-slate-900 border border-slate-800 rounded-2xl text-center flex-grow shadow-lg animate-fadeIn">
          <div className="w-14 h-14 bg-slate-800/80 border border-slate-700/50 rounded-full flex items-center justify-center text-slate-500 mb-5 shadow-inner scale-105">
            <Icon name="chat-bubble" size={24} />
          </div>
          <h4 className="text-base font-bold text-slate-300">
            {language === 'Vie' ? 'Chưa có bình luận nào' : 'No comments yet'}
          </h4>
          <p className="text-xs text-slate-500 mt-2 max-w-sm leading-relaxed">
            {language === 'Vie'
              ? 'Không tìm thấy bình luận nào khớp với bộ lọc hoặc từ khoá tìm kiếm của bạn.'
              : 'No comments found matching your filters or search keywords.'}
          </p>
        </div>
      )}
    </div>
  );
};

CommunityCommentsPage.propTypes = {
  /** Localization flag */
  language: PropTypes.oneOf(['Vie', 'Eng']),
  /** Post data in focus for detail mode. If null, displays global feed comments. */
  selectedPost: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    content: PropTypes.string.isRequired,
    privacy: PropTypes.string,
    image: PropTypes.string,
    createdAt: PropTypes.string.isRequired,
    reactCount: PropTypes.string,
    commentCount: PropTypes.string,
    isPinned: PropTypes.bool,
  }),
  /** Callback to return to dashboard list: onBackToPosts() */
  onBackToPosts: PropTypes.func,
};
