// A wheel/trackpad gesture may finish a boundary. Dragging the scrollbar,
// focus scrolling, touch, anchors and keyboard scrolling always stay native.
export function scrollAssist() {
  let timer = 0;
  let animation = 0;
  let direction = 0;
  let origin = 0;
  let last = 0;
  let velocity = 0;

  function cancel() {
    clearTimeout(timer);
    cancelAnimationFrame(animation);
    animation = direction = velocity = 0;
  }

  function settle() {
    const back = document.querySelector<HTMLElement>('[data-sheet="back"]');
    const front = document.querySelector<HTMLElement>('[data-sheet="front"]');
    const distance = (scrollY - origin) * direction;
    const sign = direction;
    direction = 0;
    if (!back || !front || distance < 48 || document.hidden) return;

    const y = scrollY;
    const end = y + front.getBoundingClientRect().top;
    const start = Math.max(y + back.getBoundingClientRect().top, end - innerHeight);
    const span = end - start;
    const progress = (y - start) / span;
    if (!(progress > 0 && progress < 1)) return;

    // Don't turn a small overshoot into a second page advance.
    const crossed = origin < start - 2 || origin > end + 2;
    const forward = crossed ? progress >= 0.5 : sign > 0;
    const passed = sign > 0 ? progress : 1 - progress;
    if (!crossed && passed < (velocity > 1.5 ? 0.14 : 0.28)) return;
    const delta = (forward ? end : start) - y;
    const duration = 350 + 180 * Math.abs(delta) / span;
    const began = performance.now();
    let expected = y;
    function tick(now: number) {
      if (Math.abs(scrollY - expected) > 1 || !front?.isConnected) {
        cancel();
        return;
      }
      const t = Math.min(1, Math.max(0, (now - began) / duration));
      expected = y + delta * (1 - (1 - t) ** 3);
      window.scrollTo({ top: expected, behavior: "instant" });
      animation = t < 1 ? requestAnimationFrame(tick) : 0;
    }
    animation = requestAnimationFrame(tick);
  }

  function wheel(event: WheelEvent, previousY: number) {
    const sign = Math.sign(event.deltaY);
    const now = performance.now();
    if (event.ctrlKey || !sign || Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        (event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable], [aria-modal=true]"))) {
      cancel();
      return;
    }
    if (sign !== direction || now - last > 160) {
      cancel();
      // Chromium can apply a compositor scroll before the passive wheel event.
      // The preceding scroll sample works in either event order.
      origin = previousY;
      direction = sign;
    }
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
    velocity = Math.abs(event.deltaY) * unit / Math.max(16, Math.min(80, now - last));
    last = now;
    clearTimeout(timer);
    timer = window.setTimeout(settle, 150);
  }

  return { cancel, wheel };
}
