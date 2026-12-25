import { useState } from 'react';
import { ShowcaseCardArtwork } from '../../data/showcaseCards';

/**
 * Renders a certificate or workshop photo from `public/milestones/` with a clean
 * dark-blue fallback illustration if an image file has not been added yet.
 */
export function MilestoneImage({ card, fit = 'cover', className = '' }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasError = !card.image || failedSrc === card.image;

  if (hasError) {
    return <ShowcaseCardArtwork card={card} className={`w-full h-full ${className}`} />;
  }

  return (
    <img
      src={card.image}
      alt={card.title}
      loading="lazy"
      onError={() => setFailedSrc(card.image)}
      className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${className}`}
    />
  );
}
