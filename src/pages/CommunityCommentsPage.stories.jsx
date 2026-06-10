import React from 'react';
import { CommunityCommentsPage } from './CommunityCommentsPage';

export default {
  title: 'Pages/CommunityComments',
  component: CommunityCommentsPage,
  tags: ['autodocs'],
  argTypes: {
    language: {
      control: { type: 'select' },
      options: ['Vie', 'Eng'],
    },
    onBackToPosts: { action: 'backToPostsClicked' },
  },
};

const mockPost = {
  id: 1,
  content: 'Cảm ơn các bạn đã ủng hộ album mới của mình! 🎵',
  privacy: 'public',
  image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80',
  createdAt: '09:30, 24 Tháng 12, 2026',
  reactCount: '1250',
  commentCount: '1250',
  isPinned: true,
  status: 'active',
};

export const GlobalFeed = {
  args: {
    language: 'Vie',
    selectedPost: null,
  },
};

export const PostCommentsDetail = {
  args: {
    language: 'Vie',
    selectedPost: mockPost,
  },
};
