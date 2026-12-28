/**
 * Truck loading animation (GSAP + ScrollTrigger)
 *
 * Follows the 36 design frames, but moves each layer continuously instead of
 * jumping from frame to frame. `t` is the design frame number (1 to 36).
 * All positions are in the 1920px artwork.
 */
(function () {
  const section = document.querySelector(".truck-loading");
  if (!section || !window.gsap || !window.ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);

  const canvas = section.querySelector(".truck-canvas");
  const context = canvas.getContext("2d");

  const CROP_TOP = 140; // empty strip above the truck in the artwork
  const DOCK = 1444; // rear edge of the truck: packs disappear left of it
  const BELT = 595; // where a pack's base rests on the conveyor

  const load = (name) => {
    const image = new Image();
    image.src = `assets/images/truck/${name}.webp`;
    return image;
  };

  const truck = load("truck");
  const conveyor = load("conveyor");
  const wheel = load("wheel");

  // Wheel centres inside truck.webp; radii match the tyres drawn there
  const WHEELS = [222.5, 829, 999.5];
  const WHEEL_Y = 491;
  const WHEEL_RX = 74;
  const WHEEL_RY = 80;

  // x = position at design frame `at`; speed = px per frame; lift = top edge when picked up
  const packs = [
    { image: load("thumsup"), at: 14, x: 1825, speed: 123, lift: 314 },
    { image: load("sprite"), at: 16, x: 1850, speed: 132, lift: 310 },
    { image: load("limca"), at: 19, x: 1837, speed: 165, lift: 307 },
    { image: load("thumsup"), at: 21, x: 1833, speed: 166, lift: 314 },
    { image: load("combo"), at: 23, x: 1809, speed: 165, lift: 314 },
  ];

  const span = (t, from, to) => gsap.utils.clamp(0, 1, (t - from) / (to - from));
  const easeInOut = gsap.parseEase("sine.inOut");
  const easeOut = gsap.parseEase("power1.out");

  // Truck: in from the left edge (1-8), parked, out to the left (30-36)
  const truckShift = (t) =>
    t < 8 ? -1444 * (1 - easeOut(span(t, 1, 8))) : -1444 * easeInOut(span(t, 30, 36));

  // Conveyor: in from the right edge (8-13), parked, out to the right (27-30)
  const conveyorX = (t) => {
    const docked = t < 27 ? easeInOut(span(t, 8, 13)) : 1 - easeInOut(span(t, 27, 30));
    return 1920 - 474 * docked;
  };

  const state = { t: 1 };

  // Turn each wheel by the distance travelled, so it rolls without slipping
  function drawWheels(shift) {
    const angle = shift / ((WHEEL_RX + WHEEL_RY) / 2);
    WHEELS.forEach((x) => {
      context.save();
      context.translate(225 + shift + x, 157 - CROP_TOP + WHEEL_Y);
      context.scale(WHEEL_RX / WHEEL_RY, 1);
      context.rotate(angle);
      context.drawImage(wheel, -WHEEL_RY, -WHEEL_RY, WHEEL_RY * 2, WHEEL_RY * 2);
      context.restore();
    });
  }

  function render() {
    const { t } = state;
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.drawImage(conveyor, conveyorX(t), 580 - CROP_TOP);

    context.save();
    context.beginPath();
    context.rect(DOCK, 0, canvas.width - DOCK, canvas.height);
    context.clip();
    packs.forEach((pack) => {
      const x = pack.x - pack.speed * (t - pack.at);
      const rest = BELT - pack.image.naturalHeight;
      // Rises smoothly off the belt as it reaches the truck
      const raised = easeInOut(span(x, 1680, 1500));
      context.drawImage(pack.image, x, rest + (pack.lift - rest) * raised - CROP_TOP);
    });
    context.restore();

    const shift = truckShift(t);
    context.drawImage(truck, 225 + shift, 157 - CROP_TOP);
    drawWheels(shift);
  }

  const images = [truck, conveyor, wheel, ...packs.map((pack) => pack.image)];
  Promise.all(images.map((image) => image.decode().catch(() => {}))).then(render);

  gsap.to(state, {
    t: 36,
    ease: "none",
    onUpdate: render,
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "+=450%",
      pin: true,
      scrub: 0.6,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
})();
