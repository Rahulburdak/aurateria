// import { useEffect, useRef } from 'react';

// const SmoothScroll = () => {
//   const isAnimating = useRef(false);
//   const animationFrame = useRef(null);
//   const targetY = useRef(window.scrollY);

//   const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

//   const smoothScrollTo = (start, end, duration = 700) => {
//     const startTime = performance.now();

//     const scroll = (now) => {
//       const elapsed = now - startTime;
//       const progress = Math.min(elapsed / duration, 1);
//       const ease = easeOutCubic(progress);

//       const currentY = start + (end - start) * ease;
//       window.scrollTo(0, currentY);

//       if (progress < 1) {
//         animationFrame.current = requestAnimationFrame(scroll);
//       } else {
//         isAnimating.current = false;
//       }
//     };

//     animationFrame.current = requestAnimationFrame(scroll);
//   };

//   const handleWheel = (e) => {
//     e.preventDefault();

//     const delta = e.deltaY;
//     const currentY = window.scrollY;

//     // Adjust scroll strength and smoothness here
//     targetY.current += delta * 3;
//     targetY.current = Math.max(0, targetY.current);

//     if (!isAnimating.current) {
//       isAnimating.current = true;
//       smoothScrollTo(currentY, targetY.current);
//     } else {
//       // Already animating — restart animation towards new target
//       cancelAnimationFrame(animationFrame.current);
//       smoothScrollTo(window.scrollY, targetY.current);
//     }
//   };

//   useEffect(() => {
//     window.addEventListener('wheel', handleWheel, { passive: false });

//     return () => {
//       window.removeEventListener('wheel', handleWheel);
//       cancelAnimationFrame(animationFrame.current);
//     };
//   }, []);

//   return null;
// };

// export default SmoothScroll;
