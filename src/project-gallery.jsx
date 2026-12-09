import React, { useEffect, useRef, useState } from 'react';

function MediaFile({ item, active }) {
  const [source, setSource] = useState(item.src);
  const [status, setStatus] = useState('idle');
  const video = useRef(null);
  const isVideo = item.type === 'video';
  const mediaName = isVideo ? 'video' : 'photo';

  useEffect(() => {
    if (!active) video.current?.pause();
  }, [active]);

  function handleError() {
    if (source === item.src && item.fallbackSrc && item.fallbackSrc !== item.src) {
      setSource(item.fallbackSrc);
      return;
    }
    setStatus('failed');
  }

  function reload() {
    setSource(item.src);
    setStatus('loading');
  }

  if (status === 'failed') {
    return (
      <div className="gallery-message">
        <p role="status">Looks like this {mediaName} didn’t load.</p>
        <button className="gallery-button" type="button" onClick={reload}>Reload {mediaName}</button>
      </div>
    );
  }

  return (
    <>
      {isVideo ? (
        <video
          key={source}
          ref={video}
          src={source}
          poster={item.poster}
          aria-label={item.caption || 'Project video'}
          playsInline
          preload={status === 'loading' ? 'metadata' : 'none'}
          controls
          onLoadedMetadata={() => setStatus('idle')}
          onError={handleError}
        />
      ) : (
        <img
          key={source}
          src={source}
          alt={item.alt || ''}
          loading="lazy"
          decoding="async"
          onLoad={() => setStatus('idle')}
          onError={handleError}
        />
      )}
      {status === 'loading' && <p className="gallery-loading" role="status">Loading {mediaName}…</p>}
    </>
  );
}

function bloggerPlayerUrl(source) {
  try {
    const url = new URL(source);
    if (url.protocol === 'https:' &&
        (url.hostname === 'www.blogger.com' || url.hostname === 'blogger.com') &&
        url.pathname === '/video.g') return url.href;
  } catch {
    return null;
  }
  return null;
}

function BloggerVideo({ item, active }) {
  const [player, setPlayer] = useState('idle');
  const source = bloggerPlayerUrl(item.src);
  const failed = player === 'failed' || !source;

  useEffect(() => {
    if (!active) setPlayer('idle');
  }, [active]);

  return (
    <>
      <div className="gallery-media">
        {source && player === 'playing' && active ? (
          <iframe
            src={source}
            title={item.caption || 'Blogger video'}
            referrerPolicy="no-referrer"
            allowFullScreen
            onError={() => setPlayer('failed')}
          />
        ) : (
          <div className="gallery-message">
            {failed && <p role="status">Looks like this video didn’t load.</p>}
            {source && (
              <button className="gallery-button" type="button" onClick={() => setPlayer('playing')}>
                {failed ? 'Reload video' : 'Watch video'}
              </button>
            )}
          </div>
        )}
      </div>
      <figcaption>
        {item.caption && <span>{item.caption}</span>}
        <a href={item.fallbackUrl || item.src} target="_blank" rel="noopener noreferrer">Open video directly</a>
      </figcaption>
    </>
  );
}

export function ProjectGallery({ project }) {
  const { media, title } = project;
  const [selected, setSelected] = useState(0);
  const track = useRef(null);

  function select(index) {
    const scroller = track.current;
    if (!scroller || index < 0 || index >= media.length) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({
      left: scroller.clientWidth * index,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  }

  function updateSelection(event) {
    const scroller = event.currentTarget;
    if (!scroller.clientWidth) return;
    const index = Math.round(scroller.scrollLeft / scroller.clientWidth);
    setSelected(Math.min(media.length - 1, Math.max(0, index)));
  }

  function moveWithKey(event) {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  }

  return (
    <section className="project-gallery" aria-label={`${title} gallery`}>
      <div className="gallery-header">
        <h4>Project gallery</h4>
        {media.length > 1 && <p className="gallery-count" aria-live="polite">{selected + 1} / {media.length}</p>}
      </div>
      <ol
        className="gallery-track"
        aria-label="Project screenshots and videos"
        tabIndex={media.length > 1 ? 0 : undefined}
        ref={track}
        onScroll={updateSelection}
        onKeyDown={moveWithKey}
      >
        {media.map((item, index) => (
          <li key={`${item.src}-${index}`}>
            <figure className="gallery-frame">
              {item.type === 'blogger-video' ? (
                <BloggerVideo item={item} active={index === selected} />
              ) : (
                <>
                  <div className="gallery-media">
                    <MediaFile item={item} active={index === selected} />
                  </div>
                  {item.caption && <figcaption>{item.caption}</figcaption>}
                </>
              )}
            </figure>
          </li>
        ))}
      </ol>
      {media.length > 1 && (
        <div className="gallery-actions">
          <button className="gallery-button" type="button" onClick={() => select(selected - 1)} disabled={selected === 0}>
            Previous
          </button>
          <button className="gallery-button" type="button" onClick={() => select(selected + 1)} disabled={selected === media.length - 1}>
            Next
          </button>
        </div>
      )}
    </section>
  );
}
