import Lenis from '@studio-freight/lenis';

// Initialize Lenis smooth scrolling with options
const lenis = new Lenis({
  duration: 1.2,               // Scroll duration in seconds
  easing: (t: number) => t * (2 - t), // easeOutQuad easing function
  smooth: true,                // Enable smooth scrolling
  direction: 'vertical',       // Vertical scroll direction
  gestureDirection: 'vertical',// Gesture direction for touch
  smoothTouch: false,          // Disable smooth scroll on touch devices (optional)
});

// Animation frame loop to keep Lenis updated every frame
function raf(time: number) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

// Start the RAF loop
requestAnimationFrame(raf);

export default lenis;
