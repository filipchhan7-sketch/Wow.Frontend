import { MARQUEE } from '@/constants/content';
import styles from './Marquee.module.css';

export default function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <div className="overflow-hidden bg-brand-choc py-3.5 text-brand-yellow motion-reduce:overflow-x-auto sm:py-4" aria-hidden="true">
      <div className={`${styles.track} flex w-max gap-10 whitespace-nowrap font-display text-xl font-bold uppercase sm:text-2xl`}>
        {items.map((t, i) => (
          <span key={`${t}-${i}`} className="flex items-center gap-10">
            {t}<span aria-hidden="true" className="text-brand-red">★</span>
          </span>
        ))}
      </div>
    </div>
  );
}
