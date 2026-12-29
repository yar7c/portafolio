import { SITE } from '@/data/site';
import { HeroTitle } from './HeroTitle';
import { Terminal } from './Terminal';

/** La portada: el oficio en grande, un resumen y una terminal de ejemplo. */
export function Hero() {
  return (
    <div
      id="inicio"
      className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-x-(--gap) gap-y-8 pt-[clamp(1.5rem,6svh,5rem)] pb-[clamp(2rem,6svh,4rem)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
    >
      <div>
        <HeroTitle rows={SITE.roleRows} />
        <ul className="mt-5 grid gap-1 text-lead leading-[1.45] text-muted">
          {SITE.summary.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <Terminal />
    </div>
  );
}
