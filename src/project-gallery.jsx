import React, { useEffect, useRef, useState } from 'react';

function MediaFile({ item, active, requested }) {
  const isVideo = item.type === 'video';
  const primarySource = item.previewSrc || item.src;
  const fallbackSource = item.previewSrc ? item.src : item.fallbackSrc;
  const [source, setSource] = useState(primarySource);
  const [status, setStatus] = useState(isVideo ? 'idle' : 'pending');
  const video = useRef(null);
  const mediaName = isVideo ? 'video' : 'photo';

  useEffect(() => {
    if (!active) video.current?.pause();
  }, [active]);

  function handleError() {
    if (source === primarySource && fallbackSource && fallbackSource !== primarySource) {
      setSource(fallbackSource);
      return;
    }
    setStatus('failed');
  }

  function reload() {
    setSource(primarySource);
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
        <>
          <img
            key={source}
            alt={item.alt || ''}
            loading={requested || status === 'loading' ? 'eager' : 'lazy'}
            decoding="async"
            src={source}
            onLoad={() => setStatus('idle')}
            onError={handleError}
          />
          {item.masks?.map(([left, top, width, height]) => (
            <span
              key={`${left}-${top}`}
              className="gallery-privacy-mask"
              aria-hidden="true"
              style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
            />
          ))}
        </>
      )}
      {(status === 'loading' || (status === 'pending' && (active || requested))) && (
        <p className="gallery-loading" role="status">Loading {mediaName}…</p>
      )}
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
  const [requested, setRequested] = useState(null);
  const track = useRef(null);
  const drag = useRef(null);
  const multiple = media.length > 1;

  function select(index) {
    const scroller = track.current;
    const slide = scroller?.children[index];
    if (!slide) return;

    setRequested(index);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollTo({
      left: slide.offsetLeft - scroller.children[0].offsetLeft,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }

  function updateSelection(event) {
    if (!multiple) return;

    const scroller = event.currentTarget;
    const step = scroller.children[1].offsetLeft - scroller.children[0].offsetLeft;
    if (step <= 0) return;

    const index = Math.round(scroller.scrollLeft / step);
    setSelected(Math.min(media.length - 1, Math.max(0, index)));
  }

  function moveWithKey(event) {
    if (event.target !== event.currentTarget) return;

    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(selected + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  }

  function startDrag(event) {
    if (!multiple || event.pointerType !== 'mouse' || event.button !== 0) return;
    if (event.target.closest('a, button, video, iframe')) return;

    const scroller = event.currentTarget;
    drag.current = { x: event.clientX, left: scroller.scrollLeft, index: selected };
    scroller.dataset.dragging = 'true';
    scroller.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    if (drag.current) {
      event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX;
    }
  }

  function endDrag(event) {
    const start = drag.current;
    if (!start) return;

    drag.current = null;
    delete event.currentTarget.dataset.dragging;

    const distance = start.x - event.clientX;
    const step = event.type === 'pointerup' && Math.abs(distance) >= 36 ? Math.sign(distance) : 0;
    select(Math.min(media.length - 1, Math.max(0, start.index + step)));
  }

  return (
    <section className="project-gallery" aria-label={`${title} gallery`}>
      <div className="gallery-header">
        <h4>Evidence</h4>
      </div>
      <ol
        className="gallery-track"
        data-multiple={multiple}
        aria-label="Project screenshots and videos"
        tabIndex={multiple ? 0 : undefined}
        ref={track}
        onScroll={updateSelection}
        onKeyDown={moveWithKey}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onDragStart={event => event.preventDefault()}
      >
        {media.map((item, index) => (
          <li key={`${item.src}-${index}`}>
            <figure className="gallery-frame">
              {item.type === 'blogger-video' ? (
                <BloggerVideo item={item} active={index === selected} />
              ) : (
                <>
                  <div className="gallery-media" style={item.aspectRatio ? { aspectRatio: item.aspectRatio } : undefined}>
                    <MediaFile
                      item={item}
                      active={index === selected}
                      requested={index === requested}
                    />
                  </div>
                  {(item.caption || (item.type === 'image' && !item.masks?.length)) && (
                    <figcaption>
                      {item.caption && <span>{item.caption}</span>}
                      {item.type === 'image' && !item.masks?.length && (
                        <a href={item.src} target="_blank" rel="noopener noreferrer">View full size</a>
                      )}
                    </figcaption>
                  )}
                </>
              )}
            </figure>
          </li>
        ))}
      </ol>
      {multiple && (
        <div className="gallery-dots" role="group" aria-label="Choose gallery item">
          {media.map((item, index) => (
            <button
              key={`${item.src}-${index}`}
              type="button"
              aria-label={`Show item ${index + 1} of ${media.length}`}
              aria-current={index === selected ? 'true' : undefined}
              onClick={() => select(index)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
