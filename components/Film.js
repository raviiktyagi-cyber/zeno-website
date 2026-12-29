import { useRef, useState } from 'react';

const track = (event, title) => { if (typeof window !== 'undefined' && window.gtag) window.gtag('event', event, { video_title: title }); };

// On a phone the WhatsApp button steps away while a video is playing.
const cover = (on) => document.body.classList.toggle('film-on', on);

// Plays a video kept in public/videos. Nothing but the small picture loads until someone presses play.
// name: file name without its ending. New video? Use a new name, because browsers keep the old file for a week.
export default function Film({ id, name, title, label, captions, spot = 'left' }) {
  const video = useRef(null);
  const [state, setState] = useState('ready'); // ready | playing | ended

  const play = () => {
    const v = video.current;
    document.querySelectorAll('.film video').forEach((x) => { if (x !== v) x.pause(); });
    if (state === 'ended') v.currentTime = 0;
    setState('playing');
    track('video_play', title);
    const p = v.play();
    if (p) p.catch(() => {}); // the controls are on screen, so a second press still works
    v.focus({ preventScroll: true });
  };

  const ended = () => {
    const v = video.current;
    cover(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen();
    setState('ended');
    track('video_complete', title);
  };

  return (
    <div className={`film film-${spot} film-${state}`} id={id}>
      <video ref={video} src={`/videos/${name}.mp4`} preload="none" playsInline controls={state === 'playing'} tabIndex={state === 'playing' ? 0 : -1} aria-label={title} onEnded={ended} onPlay={() => { setState('playing'); cover(true); }} onPause={() => cover(false)}>
        {captions && <track kind="captions" src={`/videos/${name}.vtt`} srcLang="en" label="English" />}
      </video>
      {state === 'ready' && (
        <button type="button" className="film-start" onClick={play} aria-label={`${label}: ${title}`}>
          <img src={`/videos/${name}-1600.webp`} srcSet={`/videos/${name}-800.webp 800w, /videos/${name}-1600.webp 1600w`} sizes="(max-width: 1120px) 94vw, 1080px" width="1600" height="900" loading={spot === 'left' ? 'eager' : 'lazy'} alt="" />
          <span className="film-go"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.2v15.6a1 1 0 0 0 1.53.85l12.3-7.8a1 1 0 0 0 0-1.7L8.53 3.35A1 1 0 0 0 7 4.2z" /></svg><b>{label}</b></span>
        </button>
      )}
      {state === 'ended' && (
        <div className="film-end">
          <p>Now see it with your own project.</p>
          <div><a href="#demo">Book a free demo</a><button type="button" onClick={play}>Watch again</button></div>
        </div>
      )}
    </div>
  );
}
