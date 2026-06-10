import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Modal } from './Modal';
import { Avatar } from './Avatar';
import { PrivacySelector } from './PrivacySelector';
import { Icon } from './Icon';
import { UploadBox } from './UploadBox';

export const CreatePostModal = ({
  isOpen = false,
  onClose,
  onSave,
  postToEdit = null,
  language = 'Vie',
}) => {
  const [content, setContent] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const [image, setImage] = useState('');
  const [showUpload, setShowUpload] = useState(false);

  // Sync state with postToEdit when modal opens
  useEffect(() => {
    if (isOpen) {
      if (postToEdit) {
        setContent(postToEdit.content || '');
        setPrivacy(postToEdit.privacy || 'public');
        setImage(postToEdit.image || '');
        setShowUpload(!!postToEdit.image);
      } else {
        setContent('');
        setPrivacy('public');
        setImage('');
        setShowUpload(false);
      }
    }
  }, [isOpen, postToEdit]);

  const handlePost = () => {
    if (!content.trim() && !image) return;
    if (onSave) {
      onSave({
        id: postToEdit ? postToEdit.id : Date.now(),
        content,
        privacy,
        image,
        createdAt: postToEdit ? postToEdit.createdAt : (language === 'Vie' ? 'Vừa xong' : 'Just now'),
        reactCount: postToEdit ? postToEdit.reactCount : '0',
        commentCount: postToEdit ? postToEdit.commentCount : '0',
        isPinned: postToEdit ? postToEdit.isPinned : false,
        status: postToEdit ? postToEdit.status : 'active',
      });
    }
    onClose();
  };

  const modalTitle = postToEdit
    ? (language === 'Vie' ? 'Chỉnh sửa bài đăng' : 'Edit post')
    : (language === 'Vie' ? 'Tạo bài đăng' : 'Create post');

  const footerActions = (
    <>
      <button
        type="button"
        onClick={onClose}
        className="px-6 py-2 bg-transparent hover:bg-brand-500/10 text-brand-500 font-medium rounded-[4px] text-sm md:text-base border border-brand-500 transition-all cursor-pointer active:scale-95"
      >
        {language === 'Vie' ? 'Huỷ' : 'Cancel'}
      </button>
      <button
        type="button"
        onClick={handlePost}
        disabled={!content.trim() && !image}
        className="px-6 py-2 bg-brand-500 hover:bg-brand-600 disabled:opacity-50 disabled:hover:bg-brand-500 text-white font-medium rounded-[4px] text-sm md:text-base transition-all cursor-pointer active:scale-95"
      >
        {postToEdit
          ? (language === 'Vie' ? 'Lưu thay đổi' : 'Save changes')
          : (language === 'Vie' ? 'Đăng bài' : 'Post')}
      </button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={modalTitle}
      footer={footerActions}
      size="md"
      className="bg-[#27272A]! border-white/10!"
    >
      <div className="flex flex-col gap-4 text-slate-100">
        {/* User profile row */}
        <div className="flex items-center gap-3">
          <Avatar
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
            name="G-Dragon"
            isArtist={true}
            size="md"
          />
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-bold text-white leading-none">G-Dragon</span>
              <span className="w-4 h-4 rounded-full bg-brand-500 flex items-center justify-center text-white shrink-0 scale-90">
                <Icon name="check" size={10} strokeWidth={3} className="text-white" />
              </span>
            </div>
            <PrivacySelector value={privacy} onChange={setPrivacy} language={language} />
          </div>
        </div>

        {/* Text editor box with transparent background (Figma style) */}
        <div className="w-full mt-2">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={language === 'Vie' ? 'Bạn đang nghĩ gì?' : "What's on your mind?"}
            className="w-full bg-transparent text-white placeholder-white/30 border-none outline-none focus:outline-hidden focus:ring-0 p-0 min-h-[100px] text-lg font-semibold resize-none"
          />
        </div>

        {/* Image Attachment Preview */}
        {image && (
          <div className="relative w-full rounded-xl overflow-hidden border border-white/10 bg-slate-950">
            <img src={image} alt="Preview" className="w-full max-h-[320px] object-cover" />
            <button
              type="button"
              onClick={() => setImage('')}
              className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/70 flex items-center justify-center text-white hover:bg-black/90 active:scale-95 cursor-pointer transition-colors"
            >
              <Icon name="close" size={12} strokeWidth={2.5} />
            </button>
          </div>
        )}

        {/* Upload box container */}
        {showUpload && !image && (
          <div className="w-full border border-slate-800 rounded-xl p-3 bg-slate-950/20 animate-fadeIn">
            <UploadBox
              type="cover"
              value={image}
              onChange={setImage}
              label=""
              uploadButtonText={language === 'Vie' ? 'Thêm hình ảnh' : 'Add image'}
              helperText={language === 'Vie' ? 'Hỗ trợ định dạng PNG, JPG' : 'Supports PNG, JPG format'}
            />
          </div>
        )}

        {/* Add attachments toolbar */}
        <div className="flex flex-col gap-3 mt-1.5 select-none border-t border-white/10 pt-4">
          <span className="text-sm font-medium text-white/70">
            {language === 'Vie' ? 'Thêm vào bài viết' : 'Add to your post'}
          </span>
          <div className="flex items-center gap-3">
            {/* Toggle Image Upload Box Button */}
            <button
              type="button"
              onClick={() => {
                setShowUpload(true);
              }}
              className={`w-14 h-14 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center text-brand-500 hover:text-brand-400 cursor-pointer transition-all active:scale-95 ${
                showUpload && !image ? 'border-brand-500/50 bg-brand-500/5' : ''
              }`}
              title={language === 'Vie' ? 'Ảnh' : 'Photo'}
            >
              <Icon name="image-plus" size={24} strokeWidth={1.5} />
            </button>
            
            {/* Toggle Video Upload Box Button */}
            <button
              type="button"
              onClick={() => {
                setShowUpload(true);
                alert(language === 'Vie' ? 'Tính năng tải lên video đang được phát triển!' : 'Video upload feature is under development!');
              }}
              className="w-14 h-14 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 hover:border-white/20 flex items-center justify-center text-brand-500 hover:text-brand-400 cursor-pointer transition-all active:scale-95"
              title={language === 'Vie' ? 'Video' : 'Video'}
            >
              <Icon name="video-plus" size={24} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

CreatePostModal.propTypes = {
  /** Modal open/close trigger */
  isOpen: PropTypes.bool,
  /** Close callback trigger */
  onClose: PropTypes.func.isRequired,
  /** Save/Post callback trigger: onSave(postData) */
  onSave: PropTypes.func,
  /** Preloaded post data to edit (optional) */
  postToEdit: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    content: PropTypes.string,
    privacy: PropTypes.string,
    image: PropTypes.string,
    createdAt: PropTypes.string,
    reactCount: PropTypes.string,
    commentCount: PropTypes.string,
    isPinned: PropTypes.bool,
    status: PropTypes.string,
  }),
  /** Localization flag */
  language: PropTypes.oneOf(['Vie', 'Eng']),
};
