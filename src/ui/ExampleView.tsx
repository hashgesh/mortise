import type { Topic } from '../content/types';
import { useMessages } from '../store';
import { examples } from './examples';

export function ExampleView({ topic }: { topic: Topic }) {
  const t = useMessages();
  const { View } = examples[topic.id]!;
  return (
    <div className="page">
      <View />
      <p className="row">{topic.lesson!.bad && <a className="button primary" href={`#${topic.id}-kod`}>{t.openCode}</a>}<a className="button" href={`#${topic.id}-quiz`}>{t.openQuiz}</a></p>
    </div>
  );
}
