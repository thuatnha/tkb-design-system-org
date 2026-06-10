import React, { useState } from "react";
import PropTypes from "prop-types";

/**
 * DynamicImageGallery handles displaying single or multiple images
 * dynamically adjusting based on their natural or API-provided aspect ratios.
 *
 * For multiple images, it shows a horizontal scroll carousel where each image
 * retains its aspect ratio with uniform row height. It uses custom responsiveness
 * to guarantee a portion (sliver) of the next image is visible.
 */
export const DynamicImageGallery = ({ images = [] }) => {
  const [fallbackRatios, setFallbackRatios] = useState({});

  const handleImageLoad = (index, event) => {
    const { naturalWidth, naturalHeight } = event.target;
    if (naturalWidth && naturalHeight) {
      setFallbackRatios((prev) => ({
        ...prev,
        [index]: naturalWidth / naturalHeight,
      }));
    }
  };

  const totalImages = images.length;
  if (totalImages === 0) return null;

  // 1. Precalculate all image aspect ratios and clamp between 3:4 (0.75) and 16:9 (1.7778)
  const imageRatios = images.map((img, index) => {
    let rawRatio = null;
    if (img && typeof img === "object") {
      if (img.width && img.height) {
        rawRatio = img.width / img.height;
      }
    }
    if (rawRatio === null) {
      rawRatio = fallbackRatios[index] || null;
    }

    // Clamp ratio to match feed constraints: min 3:4 (0.75) and max 16:9 (1.7778)
    return rawRatio !== null
      ? Math.max(0.75, Math.min(rawRatio, 16 / 9))
      : null;
  });

  // Count orientations to decide dominant height
  let countPortrait = 0;
  let countLandscape = 0;

  imageRatios.forEach((ratio) => {
    // If not loaded yet, assume landscape (1.6)
    const activeRatio = ratio !== null ? ratio : 1.6;
    if (activeRatio < 1.0) {
      countPortrait++;
    } else {
      countLandscape++;
    }
  });

  const isPortraitDominant = countPortrait > countLandscape;

  // Height definitions for single row multiple-image gallery
  const rowHeightClass = isPortraitDominant
    ? "h-[280px] sm:h-[340px]"
    : "h-[200px] sm:h-[240px]";

  // --- CASE A: SINGLE IMAGE ---
  if (totalImages === 1) {
    const img = images[0];
    const imgUrl = typeof img === "object" ? img.url : img;
    const ratio = imageRatios[0] || 1.6; // Default to standard landscape aspect
    const isLandscape = ratio >= 1.0;

    return (
      <div className="w-full flex justify-start select-none">
        <div
          className={`rounded-2xl overflow-hidden border border-white/10 bg-slate-900/50 transition-all duration-300 ${
            isLandscape
              ? "w-full aspect-[16/9] max-h-[360px]"
              : "max-w-[75%] aspect-[3/4] max-h-[480px] w-auto h-auto"
          }`}
          style={{ aspectRatio: ratio }}
        >
          <img
            src={imgUrl}
            alt="Single post attachment"
            onLoad={
              typeof img === "string" || !img.width || !img.height
                ? (e) => handleImageLoad(0, e)
                : undefined
            }
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    );
  }

  // --- CASE B: EXACTLY 2 IMAGES (SIDE-BY-SIDE PERFECT FIT, NO SCROLL) ---
  // Calculates dynamic proportional widths matching parent's w-full while keeping correct aspect ratios.
  if (totalImages === 2) {
    const img0 = images[0];
    const img1 = images[1];
    const imgUrl0 = typeof img0 === "object" ? img0.url : img0;
    const imgUrl1 = typeof img1 === "object" ? img1.url : img1;
    const ratio0 = imageRatios[0] || 1.6;
    const ratio1 = imageRatios[1] || 0.75;

    return (
      <div className="w-full select-none">
        <div className="flex flex-row gap-3 w-full items-stretch max-h-[320px] sm:max-h-[360px]">
          {/* Card 1 */}
          <div
            className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900/50 transition-all duration-300"
            style={{ flex: `${ratio0} 1 0%`, aspectRatio: ratio0 }}
          >
            <img
              src={imgUrl0}
              alt="Attachment 1"
              onLoad={
                typeof img0 === "string" || !img0.width || !img0.height
                  ? (e) => handleImageLoad(0, e)
                  : undefined
              }
              className="w-full h-full object-cover"
            />
          </div>
          {/* Card 2 */}
          <div
            className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900/50 transition-all duration-300"
            style={{ flex: `${ratio1} 1 0%`, aspectRatio: ratio1 }}
          >
            <img
              src={imgUrl1}
              alt="Attachment 2"
              onLoad={
                typeof img1 === "string" || !img1.width || !img1.height
                  ? (e) => handleImageLoad(1, e)
                  : undefined
              }
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  // --- CASE C: 3 OR MORE IMAGES (HORIZONTAL SCROLL WITH SLIVER PREVIEW) ---
  // We use max-w-[85%] on mobile to show 1 full image + 2nd image sliver.
  // We use sm:max-w-[46%] on desktop to show exactly 2 full images + 3rd image sliver (46% + 46% + gap = ~94% width).
  const maxWidthClass = "max-w-[85%] sm:max-w-[46%]";

  return (
    <div className="w-full select-none">
      <div className="flex flex-row gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-none w-full pb-1">
        {images.map((img, index) => {
          const imgUrl = typeof img === "object" ? img.url : img;
          const ratio = imageRatios[index] || (isPortraitDominant ? 0.75 : 1.6);
          const hasDimensions =
            typeof img === "object" && !!(img.width && img.height);

          return (
            <div
              key={index}
              className={`shrink-0 snap-start rounded-2xl overflow-hidden border border-white/10 bg-slate-900/50 transition-all duration-300 ${rowHeightClass} ${maxWidthClass}`}
              style={{ aspectRatio: ratio }}
            >
              <img
                src={imgUrl}
                alt={`Attachment ${index + 1}`}
                onLoad={
                  !hasDimensions ? (e) => handleImageLoad(index, e) : undefined
                }
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

DynamicImageGallery.propTypes = {
  /** Array of image URLs (strings) or image objects containing { url, width, height } */
  images: PropTypes.arrayOf(
    PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({
        url: PropTypes.string.isRequired,
        width: PropTypes.number,
        height: PropTypes.number,
      }),
    ]),
  ),
};
