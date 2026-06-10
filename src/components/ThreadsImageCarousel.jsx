import React, { useState, useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Icon } from './Icon';

/**
 * ThreadsImageCarousel replicates Threads' and Instagram's carousel style.
 *
 * 1. The aspect ratio of the first image locks the aspect ratio of the entire carousel.
 * 2. It renders slide-by-slide with horizontal scroll snapping (100% width per slide).
 * 3. Shows dot indicators at the bottom and navigation arrows on hover.
 */
export const ThreadsImageCarousel = ({ images = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [firstImageRatio, setFirstImageRatio] = useState(null);
  const scrollRef = useRef(null);

  const totalImages = images.length;

  // Handle first image load to calculate aspect ratio if dimensions are not provided
  const handleFirstImageLoad = (event) => {
    if (firstImageRatio !== null) return; // already set
    const { naturalWidth, naturalHeight } = event.target;
    if (naturalWidth && naturalHeight) {
      setFirstImageRatio(naturalWidth / naturalHeight);
    }
  };

  if (totalImages === 0) return null;

  // 1. Determine first image ratio and clamp it between 3:4 (0.75) and 16:9 (1.7778)
  const firstImg = images[0];
  let rawRatio = 1.6; // Default standard landscape fallback

  if (firstImg && typeof firstImg === 'object') {
    if (firstImg.width && firstImg.height) {
      rawRatio = firstImg.width / firstImg.height;
    } else if (firstImageRatio) {
      rawRatio = firstImageRatio;
    }
  } else if (firstImageRatio) {
    rawRatio = firstImageRatio;
  }

  // Clamp ratio to match Threads' constraints: min 3:4 (0.75) and max 16:9 (1.7778)
  const ratio = Math.max(0.75, Math.min(rawRatio, 16 / 9));


  // 2. Track scroll position to update active index dynamically based on actual rendered card width
  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const firstChild = scrollRef.current.firstElementChild;
      if (firstChild) {
        const slideWidth = firstChild.getBoundingClientRect().width;
        const gap = 12; // gap-3 = 12px
        const step = slideWidth + gap;
        if (step > 0) {
          const index = Math.round(scrollLeft / step);
          setActiveIndex(index);
        }
      }
    }
  };

  // 3. Scroll navigation controls
  const handlePrev = () => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const firstChild = scrollRef.current.firstElementChild;
      if (firstChild) {
        const slideWidth = firstChild.getBoundingClientRect().width;
        const gap = 12;
        scrollRef.current.scrollTo({
          left: scrollLeft - (slideWidth + gap),
          behavior: 'smooth',
        });
      }
    }
  };

  const handleNext = () => {
    if (scrollRef.current) {
      const { scrollLeft } = scrollRef.current;
      const firstChild = scrollRef.current.firstElementChild;
      if (firstChild) {
        const slideWidth = firstChild.getBoundingClientRect().width;
        const gap = 12;
        scrollRef.current.scrollTo({
          left: scrollLeft + (slideWidth + gap),
          behavior: 'smooth',
        });
      }
    }
  };

  // 4. Dot navigation click
  const handleDotClick = (index) => {
    if (scrollRef.current) {
      const firstChild = scrollRef.current.firstElementChild;
      if (firstChild) {
        const slideWidth = firstChild.getBoundingClientRect().width;
        const gap = 12;
        scrollRef.current.scrollTo({
          left: (slideWidth + gap) * index,
          behavior: 'smooth',
        });
        setActiveIndex(index);
      }
    }
  };

  return (
    <div className="w-full flex justify-center select-none">
      {/* Container locks aspect ratio using R0 */}
      <div
        className="relative w-full rounded-3xl overflow-hidden border border-white/10 bg-slate-950 group transition-all duration-300 py-3"
        style={{ aspectRatio: ratio }}
      >
        {/* Slides scroll container with padding to allow the sliver peek effect */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex flex-row w-full h-full overflow-x-auto snap-x snap-mandatory scrollbar-none scroll-smooth gap-3 px-4"
        >
          {images.map((img, index) => {
            const imgUrl = typeof img === 'object' ? img.url : img;
            const isFirst = index === 0;
            const hasDimensions = typeof img === 'object' && !!(img.width && img.height);

            return (
              <div
                key={index}
                className="w-[88%] sm:w-[90%] h-full shrink-0 snap-start relative rounded-2xl overflow-hidden"
              >
                <img
                  src={imgUrl}
                  alt={`Slide ${index + 1}`}
                  onLoad={isFirst && !hasDimensions ? handleFirstImageLoad : undefined}
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>

        {/* Left Arrow Button (shows on hover if activeIndex > 0) */}
        {activeIndex > 0 && (
          <button
            type="button"
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-xs flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer opacity-0 group-hover:opacity-100 z-10"
            aria-label="Previous slide"
          >
            <Icon name="chevron-left" size={16} strokeWidth={2.5} />
          </button>
        )}

        {/* Right Arrow Button (shows on hover if activeIndex < totalImages - 1) */}
        {activeIndex < totalImages - 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white backdrop-blur-xs flex items-center justify-center transition-all hover:scale-105 active:scale-95 cursor-pointer opacity-0 group-hover:opacity-100 z-10"
            aria-label="Next slide"
          >
            <Icon name="chevron-right" size={16} strokeWidth={2.5} />
          </button>
        )}

        {/* Page Dot Indicators (only show if there are multiple images) */}
        {totalImages > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10 bg-black/35 backdrop-blur-md px-2.5 py-1.5 rounded-full">
            {images.map((_, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => handleDotClick(index)}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    isActive ? 'bg-white scale-110' : 'bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

ThreadsImageCarousel.propTypes = {
  /** Array of image URLs (strings) or image objects containing { url, width, height } */
  images: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        url: PropTypes.string.isRequired,
        width: PropTypes.number,
        height: PropTypes.number,
      }),
    ])
  ),
};
