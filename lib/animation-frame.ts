type RafCallback = (time: number) => void;

const callbacks = new Set<RafCallback>();
let rafId = 0;
let running = false;

function loop(time: number) {
  callbacks.forEach((cb) => cb(time));
  if (callbacks.size > 0) {
    rafId = requestAnimationFrame(loop);
  } else {
    running = false;
  }
}

export function subscribeAnimationFrame(callback: RafCallback) {
  callbacks.add(callback);

  if (!running) {
    running = true;
    rafId = requestAnimationFrame(loop);
  }

  return () => {
    callbacks.delete(callback);
    if (callbacks.size === 0) {
      cancelAnimationFrame(rafId);
      running = false;
    }
  };
}
