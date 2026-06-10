import React from 'react';
import { CreateEventPage } from './CreateEventPage';

export default {
  title: 'Pages/CreateEventPage',
  component: CreateEventPage,
  tags: ['autodocs'],
  argTypes: {
    language: {
      control: { type: 'select' },
      options: ['Vie', 'Eng'],
    },
    onBack: { action: 'backClicked' },
    onSave: { action: 'saveClicked' },
    onContinue: { action: 'continueClicked' },
  },
};

export const VietnameseForm = {
  args: {
    language: 'Vie',
  },
};

export const EnglishForm = {
  args: {
    language: 'Eng',
  },
};
