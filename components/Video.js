import { useState } from 'react';
// Loads YouTube only after a tap, so the page stays fast. Shows nothing while id is empty.
export default function Video({ id, title }) {
  const [on, setOn] = useState(false);
  if (!id) return null;
  return (
    <div className="video">
      {on
        ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        : <button type="button" onClick={() => setOn(true)}><img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" /><span className="btn btn-main">Play: {title}</span></button>}
    </div>
  );
}
