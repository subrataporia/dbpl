/**
 * Truck loading: scroll-driven frame animation (GSAP + ScrollTrigger)
 * Frames: assets/images/truck-frames/frame-01.webp ... frame-36.webp
 */
(function () {
  const section = document.querySelector(".truck-loading");
  if (!section || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const FRAME_COUNT = 36;
  const canvas = section.querySelector(".truck-canvas");
  const context = canvas.getContext("2d");
  const state = { frame: 0 };

  const frames = Array.from({ length: FRAME_COUNT }, (_, index) => {
    const image = new Image();
    image.onload = render;
    image.src = `assets/images/truck-frames/frame-${String(index + 1).padStart(2, "0")}.webp`;
    return image;
  });

  function render() {
    const image = frames[Math.round(state.frame)];
    // Keep the last drawn frame until the next one has loaded
    if (image && image.complete && image.naturalWidth) {
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
    }
  }

  gsap.to(state, {
    frame: FRAME_COUNT - 1,
    ease: "none",
    onUpdate: render,
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=400%",
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
})();
