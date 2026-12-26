import { useCallback, useEffect, useRef, useState } from 'react';

// Sample rows, written the way real BOQs are written.
const rows = [
  ['SITC of VRF outdoor unit 16 HP, R410A, c/w AV mounts, complete as per spec', '2 Nos', 'VRF outdoor unit, 16 HP', 'Equipment'],
  ['Supply of 4 way cassette type IDU, cap. 2.0 TR with cordless remote', '18 Nos', 'Cassette indoor unit, 2 TR', 'Equipment'],
  ['P/F hard drawn copper pipe 15.9 mm OD with 19 mm nitrile insulation', '340 Rmt', 'Copper pipe, 15.9 mm', 'Material'],
  ['Factory fabricated GSS ducting 24G incl. flanges, gaskets, supports', '420 Sqm', 'GI duct, 24 gauge', 'Material'],
  ['Core cutting 100 mm dia in RCC slab incl. making good', '24 Nos', 'Core cutting, 100 mm', 'Labour'],
  ['Scaffolding charges for above works', '1 LS', 'Scaffolding', 'Labour'],
];

export default function BoqStage() {
  const [n, setN] = useState(0);
  const [saved, setSaved] = useState(false);
  const box = useRef(null);
  const timer = useRef(null);

  const play = useCallback(() => {
    clearInterval(timer.current);
    setSaved(false);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(rows.length); return; }
    setN(0);
    let i = 0;
    timer.current = setInterval(() => {
      i += 1; setN(i);
      if (i >= rows.length) clearInterval(timer.current);
    }, 480);
  }, []);

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { seen.disconnect(); timer.current = setTimeout(play, 700); }
    }, { threshold: 0.25 });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearInterval(timer.current); clearTimeout(timer.current); };
  }, [play]);

  const done = n >= rows.length;
  return (
    <figure className="stage" ref={box}>
      <div className="stage-tabs">
        <span className="tab-xls">Client_BOQ.xlsx</span>
        <span className="tab-zeno">ZENO project</span>
      </div>
      <ul className="stage-rows">
        {rows.map(([raw, qty, item, type], i) => (
          <li key={raw} className={i < n ? 'read' : i === n && n > 0 ? 'reading' : ''}>
            <span className="raw"><span>{raw}</span><b>{qty}</b></span>
            <span className="clean">
              <span className="clean-in"><strong>{item}</strong><em>{qty}</em><i className={`tag ${type}`}>{type}</i></span>
            </span>
          </li>
        ))}
      </ul>
      <div className="stage-foot">
        <p role="status">
          {saved ? 'Saved. All 6 items now have a budget in the project.'
            : done ? '6 rows read: 2 equipment, 2 material, 2 labour. You check, then save.'
              : 'AI is reading the client’s Excel'}
        </p>
        <span>
          <button type="button" className="btn btn-ghost" onClick={play}>Play again</button>
          <button type="button" className="btn btn-main" disabled={!done || saved} onClick={() => setSaved(true)}>{saved ? 'Saved' : 'Save to project'}</button>
        </span>
      </div>
      <figcaption>Sample BOQ. This picture shows how it works; on the demo we do it live in ZENO.</figcaption>
    </figure>
  );
}
