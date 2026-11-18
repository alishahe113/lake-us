import React from 'react';

// Maps legacy Unsplash photo IDs (if encountered) to clean biome WebP sets
const IMAGE_MAP: Record<string, string> = {
  'photo-1507525428034-b723cf961d3e': 'open-water',
  'photo-1544644181-1484b3fdfc62': 'mountain-fjord',
  'photo-1506744038136-46273834b3fb': 'alpine-basin',
  'photo-1476514525535-07fb3b4ae5f1': 'canyon-reservoir',
  'photo-1469854523086-cc02fe5d8800': 'canyon-mesa',
  'photo-1501785888041-af3ef285b470': 'cypress-basin',
  'photo-1494526585095-c41746248156': 'wooded-reservoir',
};

export function getLocalLakeImageBase(src: string): string {
  if (!src) return 'alpine-basin';

  // Extract full base slug cleanly from /images/lakes/<base>-(400w|800w|1200w).webp
  const localMatch = src.match(/\/images\/lakes\/([a-z0-9-]+?)(?:-(?:400w|800w|1200w))?\.webp/i);
  if (localMatch && localMatch[1]) {
    return localMatch[1].toLowerCase();
  }

  for (const [id, base] of Object.entries(IMAGE_MAP)) {
    if (src.includes(id)) {
      return base;
    }
  }

  return 'alpine-basin';
}

export function getLakeImageSources(src: string) {
  const base = getLocalLakeImageBase(src);
  return {
    src400: `/images/lakes/${base}-400w.webp`,
    src800: `/images/lakes/${base}-800w.webp`,
    src1200: `/images/lakes/${base}-1200w.webp`,
    srcSet: `/images/lakes/${base}-400w.webp 400w, /images/lakes/${base}-800w.webp 800w, /images/lakes/${base}-1200w.webp 1200w`,
  };
}

interface LakeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export const LakeImage: React.FC<LakeImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 800px',
  ...rest
}) => {
  const { src800, srcSet } = getLakeImageSources(src);

  return (
    <img
      src={src800}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      {...rest}
    />
  );
};
