import { useEffect, useRef, useState } from "react";
import "./story-media.css";

function ExpandIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.75 2.75h3.5v3.5M6.25 13.25h-3.5v-3.5M13.25 2.75L9 7M2.75 13.25L7 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayPauseIcon({ paused }) {
  if (paused) {
    return (
      <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
        <path d="M3 2.1v7.8L9.6 6 3 2.1z" />
      </svg>
    );
  }
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <rect x="2.4" y="2.2" width="2.4" height="7.6" rx="0.7" />
      <rect x="7.2" y="2.2" width="2.4" height="7.6" rx="0.7" />
    </svg>
  );
}

export function StoryPlaceholderTile({
  badge = "Coming soon",
  label,
  className = "",
}) {
  return (
    <div
      className={`story-frame story-placeholder ${className}`.trim()}
      role="img"
      aria-label={label ? `${label}, ${badge}` : badge}
    >
      <div className="story-placeholder-inner">
        <span className="story-placeholder-badge">{badge}</span>
        {label && <span className="story-placeholder-label">{label}</span>}
      </div>
    </div>
  );
}

export function StoryMediaTile({
  item,
  className = "",
  onOpen,
  lightboxOpen = false,
  eager = false,
}) {
  const videoRef = useRef(null);
  const [userPaused, setUserPaused] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (item.type !== "video") return;
    const video = videoRef.current;
    if (!video) return;

    let inView = false;

    const syncPlayback = () => {
      if (!video) return;
      const shouldPlay =
        inView &&
        !lightboxOpen &&
        !userPaused &&
        !reducedMotion &&
        (typeof document === "undefined" || !document.hidden);

      if (shouldPlay) {
        const p = video.play?.();
        if (p && typeof p.catch === "function") p.catch(() => {});
      } else {
        video.pause?.();
      }
    };

    const onVis = () => syncPlayback();
    document.addEventListener("visibilitychange", onVis);

    let observer = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(
        (entries) => {
          inView = Boolean(entries[0]?.isIntersecting);
          syncPlayback();
        },
        { threshold: 0.35 },
      );
      observer.observe(video);
    } else {
      inView = true;
      syncPlayback();
    }

    syncPlayback();

    return () => {
      document.removeEventListener("visibilitychange", onVis);
      observer?.disconnect();
    };
  }, [item.type, lightboxOpen, userPaused, reducedMotion]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setUserPaused(false);
      setReducedMotion(false);
      const p = video.play?.();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } else {
      setUserPaused(true);
      video.pause?.();
    }
  };

  if (item.type === "placeholder") {
    return (
      <StoryPlaceholderTile
        badge={item.badge || "Coming soon"}
        label={item.label}
        className={className}
      />
    );
  }

  return (
    <div className={`story-frame ${className}`.trim()}>
      <button
        type="button"
        className="story-frame-trigger"
        onClick={(e) => onOpen?.(e.currentTarget)}
        aria-label={`Expand: ${item.caption || item.alt}`}
      >
        {item.type === "video" ? (
          <video
            ref={videoRef}
            src={item.src}
            poster={item.poster}
            muted
            loop
            playsInline
            preload="metadata"
            width={item.width}
            height={item.height}
            style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            aria-label={item.alt}
          />
        ) : (
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
          />
        )}
        <span className="story-frame-expand" aria-hidden="true">
          <ExpandIcon />
        </span>
      </button>

      {item.type === "video" && (
        <button
          type="button"
          className="story-video-toggle"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause preview clip" : "Play preview clip"}
        >
          <PlayPauseIcon paused={!isPlaying} />
        </button>
      )}
    </div>
  );
}

export function StoryLightbox({ items, activeIndex, onClose, onSelect, returnFocusRef }) {
  const dialogRef = useRef(null);
  const touchStartX = useRef(null);
  const isOpen = activeIndex !== null && activeIndex >= 0 && items && items.length > 0;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen) {
      if (!dialog.open && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    } else if (dialog.open && typeof dialog.close === "function") {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onSelect((activeIndex + 1) % items.length);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        onSelect((activeIndex - 1 + items.length) % items.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, activeIndex, items, onSelect]);

  const handleClose = () => {
    onClose();
    requestAnimationFrame(() => {
      returnFocusRef?.current?.focus?.();
    });
  };

  return (
    <dialog
      ref={dialogRef}
      className="story-lightbox"
      aria-label="Expanded story media"
      onCancel={(e) => {
        e.preventDefault();
        handleClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) handleClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null || !items || items.length < 2) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 42) {
          if (dx < 0) onSelect((activeIndex + 1) % items.length);
          else onSelect((activeIndex - 1 + items.length) % items.length);
        }
      }}
    >
      {current && (
        <div className="story-lightbox-inner">
          <div className="story-lightbox-bar">
            <span className="story-lightbox-count">
              {items.length > 1 ? `${activeIndex + 1} / ${items.length}` : "Preview"}
            </span>
            <button
              type="button"
              className="story-lightbox-close"
              onClick={handleClose}
              aria-label="Close expanded media"
            >
              ×
            </button>
          </div>

          <div className="story-lightbox-stage">
            {current.type === "video" ? (
              <video
                key={current.src}
                src={current.src}
                poster={current.poster}
                controls
                autoPlay
                loop
                muted
                playsInline
                aria-label={current.alt}
              />
            ) : (
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
              />
            )}
          </div>

          <div className="story-lightbox-foot">
            <div className="story-lightbox-meta">
              {current.caption && (
                <p className="story-lightbox-caption">{current.caption}</p>
              )}
              {current.disclosure && (
                <p className="story-lightbox-disclosure">{current.disclosure}</p>
              )}
            </div>
            {items.length > 1 && (
              <div className="story-lightbox-nav">
                <button
                  type="button"
                  className="story-lightbox-arrow"
                  onClick={() =>
                    onSelect((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous frame"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="story-lightbox-arrow"
                  onClick={() => onSelect((activeIndex + 1) % items.length)}
                  aria-label="Next frame"
                >
                  →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
