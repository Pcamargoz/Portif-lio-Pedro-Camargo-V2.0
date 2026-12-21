import { useCallback, useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';
import type { ProjectLoopMedia, ProjectMedia } from '../content/types';
import './MediaFrame.css';

interface MediaFrameProps {
  media: ProjectMedia;
}

interface ProjectLoopProps {
  media: ProjectLoopMedia;
  fallback: ProjectMedia;
  title: string;
  fallbackFocus: RefObject<HTMLAnchorElement>;
}

export function ProjectLoop({ media, fallback, title, fallbackFocus }: ProjectLoopProps) {
  const frame = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const control = useRef<HTMLButtonElement>(null);
  const userPaused = useRef(false);
  const [reduced, setReduced] = useState(true);
  const [visible, setVisible] = useState(false);
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  const [seen, setSeen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [showFrame, setShowFrame] = useState(false);
  const [failed, setFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const load = seen && !reduced && !failed;

  const restoreFocus = useCallback(() => {
    if (document.activeElement === control.current) fallbackFocus.current?.focus();
  }, [fallbackFocus]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => {
      setReduced(preference.matches);
      if (preference.matches) {
        restoreFocus();
        player.current?.pause();
        setVisible(false);
        setPlaying(false);
        setShowFrame(false);
      }
    };
    const updateVisibility = () => setPageVisible(!document.hidden);
    updateMotion();
    document.addEventListener('visibilitychange', updateVisibility);
    preference.addEventListener('change', updateMotion);
    return () => {
      document.removeEventListener('visibilitychange', updateVisibility);
      preference.removeEventListener('change', updateMotion);
    };
  }, [restoreFocus]);

  useEffect(() => {
    if (reduced || !frame.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setSeen(true);
    });
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [reduced]);

  const play = useCallback((video: HTMLVideoElement) => {
    video.muted = true;
    void video.play().catch((error: unknown) => {
      if (player.current !== video || !video.paused) return;
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setPlaying(false);
      setShowFrame(false);
    });
  }, []);

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    if (visible && pageVisible && !userPaused.current) {
      play(video);
    } else {
      video.pause();
    }
    return () => video.pause();
  }, [load, visible, pageVisible, play]);

  function togglePlayback() {
    const video = player.current;
    if (!video) return;
    userPaused.current = !video.paused;
    if (userPaused.current) video.pause();
    else play(video);
  }

  function showPoster() {
    restoreFocus();
    setFailed(true);
    setPlaying(false);
    setShowFrame(false);
  }

  const action = playing ? 'Pausar' : 'Reproduzir';

  return (
    <div className="project-loop" ref={frame}>
      <img
        src={posterFailed ? fallback.src : media.poster}
        alt={posterFailed ? fallback.alt : `Prévia do site de ${title}`}
        width="1280"
        height="800"
        loading="lazy"
        onError={() => setPosterFailed(true)}
      />
      {load && (
        <>
          <video
            ref={player}
            className={showFrame ? 'project-loop__video is-visible' : 'project-loop__video'}
            aria-hidden="true"
            muted
            playsInline
            loop
            preload="none"
            onPlaying={() => {
              setPlaying(true);
              setShowFrame(true);
            }}
            onPause={() => setPlaying(false)}
            onError={(event) => {
              if (event.target === event.currentTarget) showPoster();
            }}
          >
            <source src={media.webm} type="video/webm" />
            <source src={media.mp4} type="video/mp4" onError={showPoster} />
          </video>
          <button ref={control} type="button" className="project-loop__control" onClick={togglePlayback} aria-label={`${action} prévia de ${title}`}>
            {action} prévia
          </button>
        </>
      )}
    </div>
  );
}

/**
 * Moldura de mídia de projeto — porta `.project__media` do legado.
 * Suporta três tipos: vídeo do YouTube (iframe lazy), imagem (img lazy) e
 * placeholder reservado para vídeo futuro.
 */
export function MediaFrame({ media }: MediaFrameProps) {
  return (
    <figure className="project__media">
      <div
        className={
          media.type === 'youtube'
            ? 'project__media-frame project__media-frame--video'
            : 'project__media-frame'
        }
      >
        {media.type === 'youtube' && media.src && (
          <iframe
            src={media.src}
            title={media.alt ?? media.caption}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        )}

        {media.type === 'image' && media.src && (
          <img src={media.src} alt={media.alt ?? ''} loading="lazy" />
        )}

        {media.type === 'placeholder' && (
          <div className="media-placeholder">
            <svg viewBox="0 0 24 24" width="44" height="44" aria-hidden="true">
              <path
                d="M5 4l14 8-14 8V4z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>
            <span>Vídeo de demonstração — em breve aqui</span>
            <code>youtube · não listado</code>
          </div>
        )}
      </div>
      <figcaption className="project__caption">
        <span>{media.caption}</span>
      </figcaption>
    </figure>
  );
}
