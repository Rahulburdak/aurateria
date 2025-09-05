export function animateNumber({ element, start = 0, end = 100, duration = 1000, formatter = null }) {
    const range = end - start;
    const startTime = performance.now();
  
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1); // Cap at 1
      const currentValue = Math.floor(start + range * progress);
  
      if (element) {
        element.textContent = formatter ? formatter(currentValue) : currentValue;
      }
  
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
  
    requestAnimationFrame(update);
  }
  