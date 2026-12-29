import { useState, type CSSProperties } from 'react';
import type { LayerId, LayerStory, Scene } from '../content/visuals';
import { useMessages } from '../store';

const layers: LayerId[] = ['time', 'log', 'cache', 'core'];
const WIDTH = 760, HEIGHT = 300, LEFT = 122, IN = 128, BEND = 22, OUT = IN + 2 * BEND;
/** Seconds the request needs for the whole trip. */
const TRIP = 2.6;

interface Box { x: number; y: number; width: number; height: number; band: number }

/** Nested boxes. `band` is the free strip on the left of a box, before the next one starts. */
function place(order: LayerId[]): Record<LayerId, Box> {
  const band = order.length > 3 ? 134 : 150;
  const boxes = {} as Record<LayerId, Box>;
  for (const id of layers) {
    // A layer that is not in the scene waits, invisible, at the outside.
    const depth = Math.max(0, order.indexOf(id));
    const x = LEFT + depth * band, y = 12 + depth * 15;
    const width = WIDTH - 8 - depth * 10 - x;
    boxes[id] = { x, y, width, height: HEIGHT - 2 * y, band: id === 'core' ? width : band };
  }
  return boxes;
}

const middle = (box: Box) => box.x + Math.min(box.band, 150) / 2;

export function LayerStoryView({ story }: { story: LayerStory }) {
  const t = useMessages();
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const scene = story.scenes[step];
  const go = (to: number) => { setStep(to); setRun(run + 1); };
  return (
    <section className="story" aria-label={t.visual}>
      <Picture story={story} scene={scene} run={run} />
      <div className="steps">
        <ol>
          {story.scenes.map((s, i) => (
            <li key={s.title}><button aria-current={i === step ? 'step' : undefined} onClick={() => go(i)}><b>{i + 1}</b>{s.title}</button></li>
          ))}
        </ol>
        <p aria-live="polite">{scene.text}</p>
        <div className="row">
          <button disabled={step === 0} onClick={() => go(step - 1)}>{t.previous}</button>
          <button className="primary" disabled={step === story.scenes.length - 1} onClick={() => go(step + 1)}>{t.next}</button>
          {scene.answeredBy && <button onClick={() => setRun(run + 1)}>{t.replay}</button>}
        </div>
      </div>
    </section>
  );
}

function Picture({ story, scene, run }: { story: LayerStory; scene: Scene; run: number }) {
  const boxes = place(scene.order);
  // Inner layers are drawn over outer ones.
  const drawn = [...layers.filter((id) => !scene.order.includes(id)), ...scene.order];
  return (
    <svg className="picture" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${scene.title}. ${scene.text}`}>
      {drawn.map((id) => {
        const { x, y, width, height } = boxes[id];
        return (
          <g key={id} className="layer" data-layer={id} data-hidden={!scene.order.includes(id) || undefined}>
            <rect rx="8" style={{ x, y, width, height } as CSSProperties} />
            <text style={{ transform: `translate(${x + 12}px, ${y + 24}px)` }}>{story.names[id]}</text>
          </g>
        );
      })}
      {story.jobs.map((job, i) => {
        const box = boxes[job.layer];
        const nth = story.jobs.slice(0, i).filter((j) => j.layer === job.layer).length;
        const mixed = scene.jobs === 'mixed';
        const [x, y, width] = mixed ? [150, 58 + i * 50, 400] : [box.x + 10, 104 + nth * 48, Math.min(box.band, 150) - 20];
        return (
          <g key={job.text} className="job" data-layer={job.layer} data-hidden={!scene.jobs || undefined} style={{ transform: `translate(${x}px, ${y}px)` }}>
            <rect rx="5" height="36" style={{ width } as CSSProperties} />
            <text x="12" y="23">{job.text}</text>
            <text className="note" x="416" y="23" data-hidden={!mixed || undefined}>{job.layer === 'core' ? story.realWork : story.extra}</text>
          </g>
        );
      })}
      <g key={run}><Trip story={story} scene={scene} boxes={boxes} /></g>
    </svg>
  );
}

/** The request going in, turning back where it is answered, and what it leaves behind. */
function Trip({ story, scene, boxes }: { story: LayerStory; scene: Scene; boxes: Record<LayerId, Box> }) {
  const turn = scene.answeredBy && middle(boxes[scene.answeredBy]) + 14;
  const start = 12;
  const length = turn ? 2 * (turn - start) + Math.PI * BEND : 1;
  const delay = (layer: LayerId, when: string) => {
    if (when === 'before') return undefined;
    const distance = middle(boxes[layer]) - start;
    return `${((when === 'in' ? distance : length - distance) / length) * TRIP}s`;
  };
  const path = turn ? `M${start} ${IN}H${turn}a${BEND} ${BEND} 0 0 1 0 ${2 * BEND}H${start}` : '';
  return (
    <>
      {turn && (
        <>
          <path className="route" d={path} />
          <path className="arrow" d={`M${LEFT - 22} ${IN - 6}l7 6l-7 6M${LEFT - 15} ${OUT - 6}l-7 6l7 6`} />
          <text className="value" x={start} y={IN - 12}>{story.request}</text>
          <text className="value late" x={start} y={OUT + 24} style={{ animationDelay: `${TRIP}s` }}>{story.response}</text>
          <circle className="traveler" r="7" style={{ offsetPath: `path("${path}")`, animationDuration: `${TRIP}s` }} />
        </>
      )}
      {turn && scene.order.map((id) => <text key={id} className="note" x={boxes[id].x + 12} y="204">{story.holds[id]}</text>)}
      {scene.records?.map((record, i) => {
        const box = boxes[record.layer];
        const nth = scene.records!.slice(0, i).filter((r) => r.layer === record.layer).length;
        const at = delay(record.layer, record.when);
        return <text key={i} className={at ? 'record late' : 'record'} x={box.x + 12} y={223 + nth * 18} style={{ animationDelay: at }}>{record.text}</text>;
      })}
    </>
  );
}
