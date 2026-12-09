import React, { useEffect, useState } from 'react';

export function BackToTop() {
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const distance = scrollHeight - clientHeight;
      const value = scrollTop > 320 && distance > 0
        ? Math.round(Math.min(1, scrollTop / distance) * 100)
        : null;
      setProgress(value);
    }

    function requestUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    const layout = new ResizeObserver(requestUpdate);
    layout.observe(document.body);
    requestUpdate();

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      layout.disconnect();
    };
  }, []);

  if (progress === null) return null;

  return (
    <a
      className="floating-top"
      href="#top"
      aria-label="Scroll to top"
      style={{ '--scroll-progress': `${progress}%` }}
    >
      <span>Top</span>
    </a>
  );
}
