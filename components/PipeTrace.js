import { useState } from 'react';

// Example figures only. They add up: 140 + 210 + 150 = 500.
const stops = [
  { id: 'store', name: 'Main store', qty: 140, lines: [['Last issue', '150 m to City hospital, 12 Dec'], ['Balance', '140 m in stock']] },
  { id: 'office', name: 'Sector 62 office', qty: 210, flag: '30 m over budget', lines: [['Received by', 'Arjun, site engineer'], ['Project budget', '180 m'], ['Extra sent', '30 m, manager has been told']] },
  { id: 'hospital', name: 'City hospital', qty: 150, lines: [['Received by', 'Imran, site engineer'], ['Project budget', '220 m'], ['Can still be sent', '70 m']] },
];

export default function PipeTrace() {
  const [open, setOpen] = useState('office');
  return (
    <figure className="trace">
      <div className="trace-head">
        <span>Copper pipe, 1/4 inch</span>
        <strong>500 m bought</strong>
      </div>
      <ul className="riser">
        {stops.map((s) => (
          <li key={s.id} className={open === s.id ? 'stop is-open' : 'stop'}>
            <button type="button" aria-expanded={open === s.id} aria-controls={`t-${s.id}`}
              onClick={() => setOpen(open === s.id ? '' : s.id)}>
              <span className="stop-name">{s.name}{s.flag && <em>{s.flag}</em>}</span>
              <span className="stop-qty">{s.qty} m</span>
            </button>
            <dl id={`t-${s.id}`} hidden={open !== s.id}>
              {s.lines.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </li>
        ))}
      </ul>
      <figcaption>Example figures. Tap a place to see its record.</figcaption>
    </figure>
  );
}
