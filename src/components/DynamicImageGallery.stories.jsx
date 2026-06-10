import React from 'react';
import { DynamicImageGallery } from './DynamicImageGallery';

export default {
  title: 'components/DynamicImageGallery',
  component: DynamicImageGallery,
  tags: ['autodocs'],
  argTypes: {
    images: { control: 'object' },
  },
  decorators: [
    (Story) => (
      <div className="max-w-[640px] w-full bg-[#1e2025] p-6 rounded-3xl border border-white/5 mx-auto">
        <h4 className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-4">
          Post Preview Container (640px max-width)
        </h4>
        <Story />
      </div>
    ),
  ],
};

const landscapeImages = [
  {
    url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    width: 800,
    height: 500,
  },
  {
    url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    width: 800,
    height: 533,
  },
  {
    url: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=800&q=80',
    width: 800,
    height: 533,
  },
];

const portraitImages = [
  {
    url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&h=800&q=80',
    width: 600,
    height: 800,
  },
  {
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=600&h=800&q=80',
    width: 600,
    height: 800,
  },
  {
    url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=600&h=800&q=80',
    width: 600,
    height: 800,
  },
];

const mixedImages = [
  landscapeImages[0],
  portraitImages[0],
  landscapeImages[1],
  portraitImages[1],
];

// 1. Single Landscape Image
export const SingleLandscape = {
  args: {
    images: [landscapeImages[0]],
  },
};

// 2. Single Portrait Image
export const SinglePortrait = {
  args: {
    images: [portraitImages[0]],
  },
};

// 3. Multiple Landscape Images (Horizontal Carousel with Sliver)
export const MultipleLandscape = {
  args: {
    images: landscapeImages,
  },
};

// 4. Multiple Portrait Images (Horizontal Carousel with Sliver)
export const MultiplePortrait = {
  args: {
    images: portraitImages,
  },
};

// 5. Mixed Orientations (Calculates dominant aspect ratio)
export const MixedOrientations = {
  args: {
    images: mixedImages,
  },
};

// 6. Fallback - URLs only (API does not provide dimensions, reads from naturalWidth/Height)
export const FallbackOnLoad = {
  args: {
    images: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&h=800&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80',
    ],
  },
};

// 7. Landscape followed by Portrait
export const LandscapeAndPortrait = {
  args: {
    images: [landscapeImages[0], portraitImages[0]],
  },
};

// 8. Portrait followed by Landscape
export const PortraitAndLandscape = {
  args: {
    images: [portraitImages[0], landscapeImages[0]],
  },
};

const userMockImages = [
  {
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    width: 2400,
    height: 800,
  },
  {
    url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=600&h=800&q=80',
    width: 800,
    height: 1200,
  },
  {
    url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=800&q=80',
    width: 1080,
    height: 1080,
  },
];

// 9. Three Images: Panoramic, Portrait, and Square
export const MixedThreeImagesDimensions = {
  args: {
    images: userMockImages,
  },
};

const squareImage = {
  url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=800&q=80',
  width: 1080,
  height: 1080,
};

const panoramicImage = {
  url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  width: 2400,
  height: 800,
};

// 10. Two Landscape Images
export const TwoLandscapes = {
  args: {
    images: [landscapeImages[0], landscapeImages[1]],
  },
};

// 11. Two Portrait Images
export const TwoPortraits = {
  args: {
    images: [portraitImages[0], portraitImages[1]],
  },
};

// 12. Two Square Images
export const TwoSquares = {
  args: {
    images: [squareImage, { ...squareImage, url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&h=800&q=80' }],
  },
};

// 13. Panoramic and Portrait
export const PanoramicAndPortrait = {
  args: {
    images: [panoramicImage, portraitImages[0]],
  },
};

// 14. Landscape and Square
export const LandscapeAndSquare = {
  args: {
    images: [landscapeImages[0], squareImage],
  },
};

// 15. Square and Portrait
export const SquareAndPortrait = {
  args: {
    images: [squareImage, portraitImages[0]],
  },
};



