import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import { Icon } from '../components/Icon';
import { CreatePostModal } from '../components/CreatePostModal';
import { DropdownMenu } from '../components/DropdownMenu';
import { Modal } from '../components/Modal';
import { FilterDropdown } from '../components/FilterDropdown';

// Mock Initial Posts Data
const INITIAL_POSTS = [
  {
    id: 1,
    content: 'Hôm nay bạn ra sao',
    privacy: 'members',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
    createdAt: '09:30, 24 Tháng 12, 2026',
    reactCount: '0',
    commentCount: '0',
    isPinned: false,
    status: 'active',
  },
  {
    id: 2,
    content: 'Buổi tiệc hôm kia các bạn thấy vui không ...',
    privacy: 'members',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
    createdAt: '10:30, 24 Tháng 12, 2026',
    reactCount: '1.250',
    commentCount: '340',
    isPinned: true,
    status: 'active',
  },
  {
    id: 3,
    content: 'Bạn có nhớ mình chưa',
    privacy: 'public',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&q=80',
    createdAt: '11:30, 24 Tháng 12, 2026',
    reactCount: '1.250',
    commentCount: '340',
    isPinned: false,
    status: 'active',
  },
  {
    id: 4,
    content: 'Bạn có nhớ mình chưa',
    privacy: 'public',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
    createdAt: '11:30, 24 Tháng 12, 2026',
    reactCount: '1.250',
    commentCount: '340',
    isPinned: false,
    status: 'active',
    isVideo: true,
    videoDuration: '1:00',
  },
];

export const CommunityPostsPage = ({ language = 'Vie', onGoToComments }) => {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'pinned'
  const [searchQuery, setSearchQuery] = useState('');
  const [privacyFilter, setPrivacyFilter] = useState('all'); // 'all' | 'public' | 'members'
  const [reactSort, setReactSort] = useState('all'); // 'all' | 'highest' | 'lowest'
  const [commentSort, setCommentSort] = useState('all'); // 'all' | 'highest' | 'lowest'

  // Modal States
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [postToEdit, setPostToEdit] = useState(null);
  
  const [deleteTargetPost, setDeleteTargetPost] = useState(null);
  const [pinTargetPost, setPinTargetPost] = useState(null);

  // Tabs layout labels
  const tabOptions = [
    { id: 'all', label: language === 'Vie' ? 'Tất cả bài đăng' : 'All posts' },
    { id: 'pinned', label: language === 'Vie' ? 'Đã ghim' : 'Pinned' },
  ];

  // Actions
  const handleAddNewPost = (newPost) => {
    if (postToEdit) {
      // Editing
      setPosts(posts.map(p => p.id === newPost.id ? { ...p, ...newPost } : p));
      setPostToEdit(null);
    } else {
      // Adding new
      setPosts([newPost, ...posts]);
    }
  };

  const handleOpenEdit = (post) => {
    setPostToEdit(post);
    setIsCreateOpen(true);
  };

  const handleToggleHide = (postId) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        const nextStatus = p.status === 'active' ? 'hidden' : 'active';
        return { ...p, status: nextStatus };
      }
      return p;
    }));
  };

  const confirmDelete = () => {
    if (deleteTargetPost) {
      setPosts(posts.filter(p => p.id !== deleteTargetPost.id));
      setDeleteTargetPost(null);
    }
  };

  const confirmPin = () => {
    if (pinTargetPost) {
      setPosts(posts.map(p => {
        if (p.id === pinTargetPost.id) {
          return { ...p, isPinned: !p.isPinned };
        }
        // If pinning a post, unpin other posts (Figma standard allows 1 pinned post)
        if (!pinTargetPost.isPinned && p.isPinned) {
          return { ...p, isPinned: false };
        }
        return p;
      }));
      setPinTargetPost(null);
    }
  };

  // Filter and sort posts
  const filteredPosts = useMemo(() => {
    let result = posts.filter(post => {
      const matchesTab = activeTab === 'all' ? true : post.isPinned;
      const matchesQuery = post.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrivacy = privacyFilter === 'all' || post.privacy === privacyFilter;
      return matchesTab && matchesQuery && matchesPrivacy;
    });

    // Sort by reactions
    if (reactSort === 'highest') {
      result.sort((a, b) => parseFloat(b.reactCount.replace('.', '')) - parseFloat(a.reactCount.replace('.', '')));
    } else if (reactSort === 'lowest') {
      result.sort((a, b) => parseFloat(a.reactCount.replace('.', '')) - parseFloat(b.reactCount.replace('.', '')));
    }

    // Sort by comments
    if (commentSort === 'highest') {
      result.sort((a, b) => parseInt(b.commentCount) - parseInt(a.commentCount));
    } else if (commentSort === 'lowest') {
      result.sort((a, b) => parseInt(a.commentCount) - parseInt(b.commentCount));
    }

    return result;
  }, [posts, activeTab, searchQuery, privacyFilter, reactSort, commentSort]);

  const privacyOptions = useMemo(() => [
    { label: language === 'Vie' ? 'Quyền riêng tư' : 'Privacy', value: 'all' },
    { label: language === 'Vie' ? 'Mọi người' : 'Public', value: 'public' },
    { label: language === 'Vie' ? 'Thành viên' : 'Members', value: 'members' },
  ], [language]);

  const reactOptions = useMemo(() => [
    { label: language === 'Vie' ? 'Lượt react' : 'Reactions', value: 'all' },
    { label: language === 'Vie' ? 'Cao nhất' : 'Highest', value: 'highest' },
    { label: language === 'Vie' ? 'Thấp nhất' : 'Lowest', value: 'lowest' },
  ], [language]);

  const commentOptions = useMemo(() => [
    { label: language === 'Vie' ? 'Bình luận' : 'Comments', value: 'all' },
    { label: language === 'Vie' ? 'Nhiều nhất' : 'Most comments', value: 'highest' },
    { label: language === 'Vie' ? 'Ít nhất' : 'Least comments', value: 'lowest' },
  ], [language]);

  return (
    <div className="flex-grow p-6 overflow-y-auto space-y-6 flex flex-col bg-slate-950 text-slate-100 select-none">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold text-slate-100">
            {language === 'Vie' ? 'Bài đăng' : 'Posts'}
          </h2>
          <span className="text-xs text-slate-400">
            {language === 'Vie' ? 'Quản lý các bài đăng của bạn trên cộng đồng' : 'Manage your posts on community'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setPostToEdit(null);
            setIsCreateOpen(true);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 active:scale-95 text-white font-bold rounded-full text-xs transition-all shadow-lg shadow-brand-500/10 cursor-pointer animate-fadeIn"
        >
          <Icon name="plus" size={16} />
          <span>{language === 'Vie' ? 'Tạo bài đăng' : 'Create post'}</span>
        </button>
      </div>

      {/* Filter toolbar block */}
      <div className="flex flex-col gap-4">
        {/* Left tabs filter */}
        <div className="flex gap-2.5 select-none">
          {tabOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setActiveTab(opt.id);
              }}
              className={`px-5 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                activeTab === opt.id
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-transparent text-slate-455 border border-slate-700 hover:text-slate-100 hover:border-slate-505'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Search input (Full width white) */}
        <div className="w-full relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search"
            className="w-full bg-white text-slate-900 placeholder-slate-400 pl-11 pr-10 py-3 rounded-full text-sm outline-hidden focus:ring-2 focus:ring-brand-500/20 transition-all border border-slate-200"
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

        {/* Dropdown Filters Selector Row (Right Aligned) */}
        <div className="flex flex-wrap justify-end items-center gap-3 w-full">
          {/* Privacy Dropdown */}
          <FilterDropdown
            options={privacyOptions}
            value={privacyFilter}
            onChange={setPrivacyFilter}
            defaultValue="all"
            minWidth="140px"
          />

          {/* Reactions Dropdown */}
          <FilterDropdown
            options={reactOptions}
            value={reactSort}
            onChange={setReactSort}
            defaultValue="all"
            minWidth="120px"
          />

          {/* Comments Dropdown */}
          <FilterDropdown
            options={commentOptions}
            value={commentSort}
            onChange={setCommentSort}
            defaultValue="all"
            minWidth="120px"
          />
        </div>
      </div>

      {/* Table view */}
      {filteredPosts.length > 0 ? (
        <div className="bg-[#27272A]/20 border border-white/10 rounded-2xl overflow-hidden shadow-xl flex-grow flex flex-col justify-between">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-350 border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-slate-400 font-semibold text-xs select-none">
                  <th className="px-6 py-4 w-[50%]">{language === 'Vie' ? 'Bài đăng' : 'Post'}</th>
                  <th className="px-6 py-4 w-[16%]">{language === 'Vie' ? 'Quyền riêng tư' : 'Privacy'}</th>
                  <th className="px-6 py-4 w-[11%] text-center">{language === 'Vie' ? 'Lượt react' : 'Reactions'}</th>
                  <th className="px-6 py-4 w-[11%] text-center">{language === 'Vie' ? 'Bình luận' : 'Comments'}</th>
                  <th className="px-6 py-4 w-[12%] text-center">{language === 'Vie' ? 'Hành động' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredPosts.map((post) => {
                  const menuItems = [
                    {
                      label: post.isPinned
                        ? (language === 'Vie' ? 'Bỏ ghim bài đăng' : 'Unpin post')
                        : (language === 'Vie' ? 'Ghim bài đăng' : 'Pin post'),
                      icon: 'pin',
                      onClick: () => setPinTargetPost(post),
                    },
                    {
                      label: post.status === 'active'
                        ? (language === 'Vie' ? 'Ẩn bài đăng' : 'Hide post')
                        : (language === 'Vie' ? 'Hiện bài đăng' : 'Show post'),
                      icon: 'eye-slash',
                      onClick: () => handleToggleHide(post.id),
                    },
                    {
                      label: language === 'Vie' ? 'Xoá bài đăng' : 'Delete post',
                      icon: 'trash',
                      variant: 'danger',
                      onClick: () => setDeleteTargetPost(post),
                    },
                  ];

                  return (
                    <tr key={post.id} className="hover:bg-white/[0.02] transition-colors group">
                      {/* Post column */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3.5">
                          {post.image && (
                            <div className="relative w-16 h-12 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-slate-950">
                              <img src={post.image} alt="Preview" className="w-full h-full object-cover" />
                              {post.isVideo && (
                                <span className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/75 text-white text-[9px] font-semibold rounded select-none leading-none">
                                  {post.videoDuration || '1:00'}
                                </span>
                              )}
                            </div>
                          )}
                          <div className="flex flex-col min-w-0">
                            <span className="text-xs font-bold text-slate-100 truncate group-hover:text-brand-400 transition-colors select-text">
                              {post.content}
                            </span>
                            <span className="text-[11px] text-slate-500 mt-1 select-none">{post.createdAt}</span>
                          </div>
                        </div>
                      </td>

                      {/* Privacy Column */}
                      <td className="px-6 py-4 select-none text-xs text-slate-200">
                        {post.privacy === 'public'
                          ? (language === 'Vie' ? 'Mọi người' : 'Public')
                          : (language === 'Vie' ? 'Thành viên' : 'Members')}
                      </td>

                      {/* Reactions Column */}
                      <td className="px-6 py-4 text-center text-xs font-semibold text-slate-200 select-none">
                        {post.reactCount}
                      </td>

                      {/* Comments Column */}
                      <td className="px-6 py-4 text-center text-xs font-semibold select-none">
                        <button
                          type="button"
                          onClick={() => onGoToComments && onGoToComments(post)}
                          className="text-slate-200 hover:text-brand-400 transition-all cursor-pointer"
                        >
                          {post.commentCount}
                        </button>
                      </td>

                      {/* Actions Column (Figma standard inline icons) */}
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(post)}
                            className="text-slate-400 hover:text-brand-400 p-1.5 transition-colors cursor-pointer rounded-lg hover:bg-slate-800/40"
                            title={language === 'Vie' ? 'Chỉnh sửa' : 'Edit'}
                          >
                            <Icon name="pencil-paper" size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onGoToComments && onGoToComments(post)}
                            className="text-slate-400 hover:text-brand-400 p-1.5 transition-colors cursor-pointer rounded-lg hover:bg-slate-800/40"
                            title={language === 'Vie' ? 'Bình luận' : 'Comments'}
                          >
                            <Icon name="chat-bubble" size={16} />
                          </button>
                          <DropdownMenu items={menuItems} align="right" />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Custom Figma-style Pagination Bar */}
          <div className="flex justify-center items-center gap-2 p-5 border-t border-white/10 mt-auto select-none">
            <button
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-slate-700 bg-slate-900 text-slate-400 hover:text-white cursor-pointer transition-colors"
            >
              <Icon name="chevron-left" size={14} />
            </button>

            <button
              type="button"
              className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-brand-500 text-white font-bold text-xs"
            >
              1
            </button>

            <span className="text-brand-500 font-extrabold text-sm px-1">...</span>

            {[10, 11, 12, 13, 14, 15, 16, 17, 18].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => alert(`Đang chuyển sang trang ${page}`)}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md border border-brand-500/30 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs cursor-pointer transition-colors"
              >
                {page}
              </button>
            ))}

            <span className="text-brand-500 font-extrabold text-sm px-1">...</span>

            <button
              type="button"
              onClick={() => alert(`Đang chuyển sang trang 100`)}
              className="inline-flex items-center justify-center w-9 h-8 rounded-md border border-brand-500/30 bg-slate-900 hover:bg-slate-800 text-white font-medium text-xs cursor-pointer transition-colors"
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
        <div className="flex flex-col items-center justify-center p-16 bg-slate-900 border border-slate-800 rounded-2xl text-center flex-grow shadow-lg">
          <div className="w-14 h-14 bg-slate-800/80 border border-slate-700/50 rounded-full flex items-center justify-center text-slate-500 mb-5 shadow-inner scale-105">
            <Icon name="chat-bubble" size={24} />
          </div>
          <h4 className="text-base font-bold text-slate-300">
            {language === 'Vie' ? 'Chưa có bài đăng nào' : 'No posts yet'}
          </h4>
          <p className="text-xs text-slate-500 mt-2 max-w-sm leading-relaxed">
            {language === 'Vie'
              ? 'Quản lý các bài đăng của bạn trên cộng đồng. Bấm tạo bài đăng để viết tin mới chia sẻ tới người hâm mộ.'
              : 'Manage your posts on community. Click create post to write a new update for your fans.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setPostToEdit(null);
              setIsCreateOpen(true);
            }}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer active:scale-95 shadow-md shadow-brand-500/10"
          >
            <Icon name="plus" size={14} />
            <span>{language === 'Vie' ? 'Tạo bài đăng đầu tiên' : 'Create first post'}</span>
          </button>
        </div>
      )}

      {/* Create / Edit Modal dialog */}
      <CreatePostModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSave={handleAddNewPost}
        postToEdit={postToEdit}
        language={language}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deleteTargetPost}
        onClose={() => setDeleteTargetPost(null)}
        title={language === 'Vie' ? 'Xoá bài đăng' : 'Delete post'}
        footer={
          <>
            <button
              type="button"
              onClick={() => setDeleteTargetPost(null)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              {language === 'Vie' ? 'Huỷ' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={confirmDelete}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              {language === 'Vie' ? 'Xoá' : 'Delete'}
            </button>
          </>
        }
      >
        <p className="text-xs text-slate-300 leading-relaxed">
          {language === 'Vie'
            ? 'Bạn có chắc chắn muốn xoá bài đăng này? Hành động này sẽ gỡ bài đăng vĩnh viễn khỏi cộng đồng và không thể hoàn tác.'
            : 'Are you sure you want to delete this post? This action will permanently remove the post from the community and cannot be undone.'}
        </p>
      </Modal>

      {/* Pin Confirmation Modal */}
      <Modal
        isOpen={!!pinTargetPost}
        onClose={() => setPinTargetPost(null)}
        title={pinTargetPost?.isPinned ? (language === 'Vie' ? 'Bỏ ghim bài đăng' : 'Unpin post') : (language === 'Vie' ? 'Ghim bài đăng' : 'Pin post')}
        footer={
          <>
            <button
              type="button"
              onClick={() => setPinTargetPost(null)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              {language === 'Vie' ? 'Huỷ' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={confirmPin}
              className="px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-xl text-xs transition-colors cursor-pointer"
            >
              {pinTargetPost?.isPinned
                ? (language === 'Vie' ? 'Bỏ ghim' : 'Unpin')
                : (language === 'Vie' ? 'Ghim' : 'Pin')}
            </button>
          </>
        }
      >
        <p className="text-xs text-slate-300 leading-relaxed">
          {pinTargetPost?.isPinned
            ? (language === 'Vie'
                ? 'Bạn có chắc chắn muốn bỏ ghim bài đăng này? Bài đăng sẽ không còn hiển thị ở đầu bảng tin nữa.'
                : 'Are you sure you want to unpin this post? The post will no longer be stickied to the top of the feed.')
            : (language === 'Vie'
                ? 'Bài đăng này sẽ được hiển thị cố định ở đầu trang cộng đồng. Các bài viết ghim cũ hơn sẽ tự động được bỏ ghim.'
                : 'This post will be stickied to the top of the community feed. Any previously pinned posts will be automatically unpinned.')}
        </p>
      </Modal>
    </div>
  );
};

CommunityPostsPage.propTypes = {
  /** Localization flag */
  language: PropTypes.oneOf(['Vie', 'Eng']),
  /** Callback triggered when user navigates to comments view of a post: onGoToComments(post) */
  onGoToComments: PropTypes.func,
};
