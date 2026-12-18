const callbacks = new WeakMap();
let observer;

function getObserver() {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return null;

  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const reveal = callbacks.get(entry.target);
        callbacks.delete(entry.target);
        observer.unobserve(entry.target);
        reveal?.();
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.01 },
  );

  return observer;
}

export function observeOnce(target, onShow) {
  const io = target && getObserver();
  if (!io) {
    onShow();
    return () => {};
  }

  callbacks.set(target, onShow);
  io.observe(target);

  return () => {
    callbacks.delete(target);
    io.unobserve(target);
  };
}
