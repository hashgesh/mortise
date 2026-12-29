import type { Locale } from '../i18n';

export type LayerId = 'time' | 'log' | 'cache' | 'core';

export interface Scene {
  title: string;
  text: string;
  /** Layers from the outside in. The last one does the real work. */
  order: LayerId[];
  /** `mixed`: all jobs in one method. `split`: each job moved to its own layer. */
  jobs?: 'mixed' | 'split';
  /** The layer that answers the request. Without it, no request is shown. */
  answeredBy?: LayerId;
  /** What each layer holds. `in` and `out` appear as the request passes on its way in or back. */
  records?: { layer: LayerId; text: string; when: 'before' | 'in' | 'out' }[];
}

/** A picture story about nested layers: the same picture changes from scene to scene. */
export interface LayerStory {
  /** Class names, as in the code samples. */
  names: Record<LayerId, string>;
  jobs: { layer: LayerId; text: string }[];
  request: string;
  response: string;
  /** What the records of each layer mean, shown while a request runs. */
  holds: Partial<Record<LayerId, string>>;
  realWork: string;
  extra: string;
  scenes: Scene[];
}

const names = { time: 'TimedPrices', log: 'LoggedPrices', cache: 'CachedPrices', core: 'PriceList' };

const decorator: Record<Locale, LayerStory> = {
  tr: {
    names, request: 'price("tea")', response: '30', holds: { log: 'kayıt', cache: 'saklanan', core: 'sorgu' }, realWork: 'asıl iş', extra: 'ek özellik',
    jobs: [
      { layer: 'log', text: 'kaydı yaz' }, { layer: 'cache', text: 'önbelleğe bak' },
      { layer: 'core', text: 'fiyatı bul' }, { layer: 'cache', text: 'önbelleğe koy' },
    ],
    scenes: [
      { title: 'Sorun', order: ['core'], jobs: 'mixed', text: 'PriceList’in asıl işi fiyatı bulmak. Kayıt ve önbellek de aynı metoda girince o tek satır arada kayboldu.' },
      { title: 'Fikir', order: ['log', 'cache', 'core'], jobs: 'split', text: 'Her ek iş kendi kutusuna taşınır ve kutular iç içe geçer. Hepsi dışarıdan aynı görünür: ürünü verirsin, fiyatı alırsın.' },
      {
        title: 'İlk istek', order: ['log', 'cache', 'core'], answeredBy: 'core',
        text: 'İstek dıştan içe iner. LoggedPrices kaydı yazar. CachedPrices’ta çay yoktur, bu yüzden PriceList sorguyu yapar. Dönüşte CachedPrices 30’u saklar.',
        records: [{ layer: 'log', text: 'price tea', when: 'in' }, { layer: 'core', text: '1 kez', when: 'in' }, { layer: 'cache', text: 'tea → 30', when: 'out' }],
      },
      {
        title: 'Aynı istek, ikinci kez', order: ['log', 'cache', 'core'], answeredBy: 'cache',
        text: 'Kayıt yine yazılır ama istek CachedPrices’tan geri döner. PriceList’e hiç ulaşmaz.',
        records: [
          { layer: 'log', text: 'price tea', when: 'before' }, { layer: 'log', text: 'price tea', when: 'in' },
          { layer: 'cache', text: 'tea → 30', when: 'before' }, { layer: 'core', text: '1 kez', when: 'before' },
        ],
      },
      {
        title: 'Sıra değişirse', order: ['cache', 'log', 'core'], answeredBy: 'cache',
        text: 'Önbellek dışta olsaydı ikinci istek kayda ulaşmadan dönerdi. İki istek yapılır, kayıtta tek satır kalır.',
        records: [
          { layer: 'cache', text: 'tea → 30', when: 'before' }, { layer: 'log', text: 'price tea', when: 'before' }, { layer: 'core', text: '1 kez', when: 'before' },
        ],
      },
      {
        title: 'Yeni özellik', order: ['time', 'log', 'cache', 'core'],
        text: 'Süre ölçümü de istendi. En dışa bir kutu daha eklenir, içerideki üç kutunun koduna dokunulmaz.',
        records: [
          { layer: 'time', text: 'yeni', when: 'before' }, { layer: 'log', text: 'aynı', when: 'before' },
          { layer: 'cache', text: 'aynı', when: 'before' }, { layer: 'core', text: 'aynı', when: 'before' },
        ],
      },
    ],
  },
  en: {
    names, request: 'price("tea")', response: '30', holds: { log: 'log', cache: 'stored', core: 'queries' }, realWork: 'the real job', extra: 'extra feature',
    jobs: [
      { layer: 'log', text: 'write log' }, { layer: 'cache', text: 'check cache' },
      { layer: 'core', text: 'find price' }, { layer: 'cache', text: 'fill cache' },
    ],
    scenes: [
      { title: 'Problem', order: ['core'], jobs: 'mixed', text: 'The real job of PriceList is finding the price. Once logging and caching moved into the same method, that one line got lost.' },
      { title: 'Idea', order: ['log', 'cache', 'core'], jobs: 'split', text: 'Each extra job moves to its own box, and the boxes nest. From the outside they all look the same: give a product, get a price.' },
      {
        title: 'First request', order: ['log', 'cache', 'core'], answeredBy: 'core',
        text: 'The request travels inward. LoggedPrices writes a log line. CachedPrices has no tea yet, so PriceList runs the query. On the way back, CachedPrices keeps the 30.',
        records: [{ layer: 'log', text: 'price tea', when: 'in' }, { layer: 'core', text: '1', when: 'in' }, { layer: 'cache', text: 'tea → 30', when: 'out' }],
      },
      {
        title: 'Same request again', order: ['log', 'cache', 'core'], answeredBy: 'cache',
        text: 'The log line is written again, but the request turns back at CachedPrices. It never reaches PriceList.',
        records: [
          { layer: 'log', text: 'price tea', when: 'before' }, { layer: 'log', text: 'price tea', when: 'in' },
          { layer: 'cache', text: 'tea → 30', when: 'before' }, { layer: 'core', text: '1', when: 'before' },
        ],
      },
      {
        title: 'In a different order', order: ['cache', 'log', 'core'], answeredBy: 'cache',
        text: 'With the cache on the outside, the second request would turn back before the log. Two requests are made, but only one line is logged.',
        records: [
          { layer: 'cache', text: 'tea → 30', when: 'before' }, { layer: 'log', text: 'price tea', when: 'before' }, { layer: 'core', text: '1', when: 'before' },
        ],
      },
      {
        title: 'New feature', order: ['time', 'log', 'cache', 'core'],
        text: 'Timing is requested too. One more box goes on the outside, and the code of the three inner boxes is not touched.',
        records: [
          { layer: 'time', text: 'new', when: 'before' }, { layer: 'log', text: 'same', when: 'before' },
          { layer: 'cache', text: 'same', when: 'before' }, { layer: 'core', text: 'same', when: 'before' },
        ],
      },
    ],
  },
};

export const visuals: Record<Locale, Record<string, LayerStory>> = { tr: { decorator: decorator.tr }, en: { decorator: decorator.en } };
