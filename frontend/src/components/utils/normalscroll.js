import { useRef } from 'react';

export const normalScroll = (container, scrollDirection, scrollValue, currentTranslateXRef) => {
  if (!container) return;

  let currentTranslateX = currentTranslateXRef.current;

  const maxTranslateX = 0;
  const minTranslateX = -(container.scrollWidth - container.clientWidth);

  if (scrollDirection === 'left') {
    currentTranslateX += scrollValue;
  } else if (scrollDirection === 'right') {
    currentTranslateX -= scrollValue;
  }

  // Clamp the value
  currentTranslateX = Math.max(minTranslateX, Math.min(currentTranslateX, maxTranslateX));

  currentTranslateXRef.current = currentTranslateX;

  container.style.transform = `translateX(${currentTranslateX}px)`;
  container.style.transition = 'transform 0.3s ease';
};

