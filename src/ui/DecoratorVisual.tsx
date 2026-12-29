import { Fragment, useState, type ReactNode } from 'react';
import { useMessages } from '../store';

type Layer = 'gray' | 'frame' | 'date';
const layers: Layer[] = ['gray', 'frame', 'date'];
const classes = { gray: 'Grayscale', frame: 'Framed', date: 'Dated' };

/** Each one takes a picture and gives back a picture, just like the pattern does. */
const add: Record<Layer, (inner: ReactNode) => ReactNode> = {
  gray: (inner) => <g style={{ filter: 'grayscale(1)' }}>{inner}</g>,
  frame: (inner) => <><rect width="200" height="150" fill="#e8590c" /><g transform="translate(16 12) scale(.84)">{inner}</g></>,
  date: (inner) => <>{inner}<text x="190" y="140" textAnchor="end" fontSize="20" fontWeight="700" fill="#ffd43b" stroke="#1d1e24" strokeWidth="4" paintOrder="stroke">29.12.26</text></>,
};

const photo = (
  <>
    <rect width="200" height="150" fill="#8fd3ff" />
    <circle cx="150" cy="38" r="17" fill="#ffd43b" />
    <path d="M0 104 58 40l40 44 26-26 76 62v30H0z" fill="#5b6ee1" />
    <path d="M58 40l-16 18 10 6 8-6 8 7 7-7z" fill="#fff" />
    <path d="M0 112q50-16 100 0t100 0v38H0z" fill="#2b9e6b" />
    <path d="M37 118h6v14h-6z" fill="#7a4a24" />
    <path d="M40 78l12 22h-24zM40 92l15 28h-30z" fill="#14603f" />
  </>
);

/** The code for a picture, one line for each object inside another. */
const code = (order: Layer[]) => [...order].reverse().map((id, i) => `${'\t'.repeat(i)}new ${classes[id]}(`).concat(`${'\t'.repeat(order.length)}new Photo()${')'.repeat(order.length)}`);

export function DecoratorVisual() {
  const t = useMessages().photo;
  const [order, setOrder] = useState<Layer[]>(layers);
  const steps = order.map((_, i) => order.slice(0, i + 1));
  return (
    <section className="visual" aria-label={t.title}>
      <p className="lead">{t.lead}</p>
      <div className="strip">
        <Picture label={t.photo} order={[]} />
        {steps.map((step, i) => (
          <Fragment key={step.join()}>
            <span className="plus"><b>+</b>{t[order[i]]}</span>
            <Picture label={[t.photo, ...step.map((id) => t[id])].join(' + ')} order={step} />
          </Fragment>
        ))}
      </div>
      <div className="row">
        {layers.map((id) => (
          <button key={id} aria-pressed={order.includes(id)} onClick={() => setOrder(order.includes(id) ? order.filter((x) => x !== id) : [...order, id])}>
            {order.includes(id) ? '✓' : '+'} {t[id]}
          </button>
        ))}
        <span>{t.hint}</span>
      </div>
    </section>
  );
}

function Picture({ label, order }: { label: string; order: Layer[] }) {
  return (
    <figure>
      <svg viewBox="0 0 200 150" role="img" aria-label={label}>{order.reduce<ReactNode>((inner, id) => add[id](inner), photo)}</svg>
      <pre>{code(order).map((line, i) => <Fragment key={i}>{i === 0 ? <b>{line}</b> : line}{'\n'}</Fragment>)}</pre>
    </figure>
  );
}
