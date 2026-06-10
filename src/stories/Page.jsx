import React from 'react';
import PropTypes from 'prop-types';
import { CreateEventPage } from '../pages/CreateEventPage';

export const Page = ({ language = 'Vie', ...props }) => {
  return (
    <CreateEventPage
      language={language}
      onBack={() => alert('[Page Example] Back to my events clicked')}
      onSave={(data) => {
        console.log('[Page Example] Saved draft:', data);
        alert('[Page Example] Draft saved successfully!');
      }}
      onContinue={(data) => {
        console.log('[Page Example] Continue details:', data);
        alert('[Page Example] Steps 1 validated! Transitioning to Step 2...');
      }}
      {...props}
    />
  );
};

Page.propTypes = {
  /** Language configuration code: 'Vie' | 'Eng' */
  language: PropTypes.oneOf(['Vie', 'Eng']),
};
