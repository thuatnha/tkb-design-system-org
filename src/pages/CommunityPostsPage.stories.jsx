import React from 'react';
import { CommunityPostsPage } from './CommunityPostsPage';

export default {
  title: 'Pages/CommunityPosts',
  component: CommunityPostsPage,
  tags: ['autodocs'],
  argTypes: {
    language: {
      control: { type: 'select' },
      options: ['Vie', 'Eng'],
    },
    onGoToComments: { action: 'goToCommentsClicked' },
  },
};

export const Vietnamese = {
  args: {
    language: 'Vie',
  },
};

export const English = {
  args: {
    language: 'Eng',
  },
};
