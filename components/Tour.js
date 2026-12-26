import { useState } from 'react';
import PipeTrace from './PipeTrace';
import { CostScreen, RateScreen, RequestScreen, TeamScreen } from './Screens';

const steps = [
  ['Site asks for material', 'The request is checked against the BOQ. If it goes over, nobody can approve it without writing a reason.', RequestScreen],
  ['You buy at the right rate', 'While making the order you see what you paid for the same item in the last year, from every vendor.', RateScreen],
  ['You see where it went', 'Store, site one, site two. Every metre has a place and the name of the person who received it.', PipeTrace],
  ['The cost adds itself up', 'Material, equipment, subcontractor bills and expenses collect on the project. No month-end Excel.', CostScreen],
  ['You know who did the work', 'See who is using ZENO and who has stopped. Send a WhatsApp reminder in one tap.', TeamScreen],
];

export default function Tour() {
  const [at, setAt] = useState(0);
  const Screen = steps[at][2];
  return (
    <div className="tour">
      <ol className="tour-list">
        {steps.map(([t, d], i) => (
          <li key={t} className={i === at ? 'on' : ''}>
            <button type="button" aria-expanded={i === at} aria-controls="tour-screen" onClick={() => setAt(i)}><span>{i + 1}</span>{t}</button>
            {i === at && <p>{d}</p>}
          </li>
        ))}
      </ol>
      <div className="tour-screen" id="tour-screen" aria-live="polite">
        <Screen />
        {at !== 2 && <p className="cap">Example figures. Buttons work, try them.</p>}
        {at < steps.length - 1
          ? <button type="button" className="next" onClick={() => setAt(at + 1)}>Next: {steps[at + 1][0].toLowerCase()}</button>
          : <a className="next" href="/book-demo">See it with your own project</a>}
      </div>
    </div>
  );
}
