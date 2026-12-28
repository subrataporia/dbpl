/** Smooth page scrolling (Lenis), kept in step with GSAP ScrollTrigger */
(function () {
  if (!window.Lenis || !window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const lenis = new Lenis({
    lerp: 0.09,
    anchors: true,
    // The mobile menu keeps its own native scrolling
    prevent: (node) => node.id === "mobile-sidebar",
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
})();
