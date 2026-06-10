import React from 'react';
import { ThreadsImageCarousel } from './ThreadsImageCarousel';

export default {
  title: 'components/ThreadsImageCarousel',
  component: ThreadsImageCarousel,
  tags: ['autodocs'],
  argTypes: {
    images: { control: 'object' },
  },
  decorators: [
    (Story) => (
      <div className="max-w-[500px] w-full bg-[#1e2025] p-6 rounded-3xl border border-white/5 mx-auto">
        <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-4">
          Threads Feed Container (500px max-width)
        </h4>
        <Story />
      </div>
    ),
  ],
};

const landscapeDominantSet = [
  // First image is landscape (16:10)
  {
    url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    width: 800,
    height: 500,
  },
  // Second is portrait
  {
    url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&h=800&q=80',
    width: 600,
    height: 800,
  },
  // Third is square
  {
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=800&q=80',
    width: 800,
    height: 800,
  },
];

const portraitDominantSet = [
  // First image is portrait (3:4)
  {
    url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&h=800&q=80',
    width: 600,
    height: 800,
  },
  // Second is landscape
  {
    url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    width: 800,
    height: 500,
  },
  // Third is square
  {
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=800&q=80',
    width: 800,
    height: 800,
  },
];

const squareDominantSet = [
  // First image is square (1:1)
  {
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=800&q=80',
    width: 800,
    height: 800,
  },
  // Second is landscape
  {
    url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    width: 800,
    height: 500,
  },
  // Third is portrait
  {
    url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&h=800&q=80',
    width: 600,
    height: 800,
  },
];

// 1. Landscape Dominant Carousel
export const LandscapeDominant = {
  args: {
    images: landscapeDominantSet,
  },
};

// 2. Portrait Dominant Carousel
export const PortraitDominant = {
  args: {
    images: portraitDominantSet,
  },
};

// 3. Square Dominant Carousel
export const SquareDominant = {
  args: {
    images: squareDominantSet,
  },
};

// 4. Fallback Dynamic (URLs only, locking ratio on first image load)
export const FallbackDynamic = {
  args: {
    images: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80', // Landscape
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&h=800&q=80', // Portrait
    ],
  },
};
