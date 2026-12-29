import { SITE } from '@/data/site';
import { ThemeToggle } from './ThemeToggle';

/** El menú se añade en la etapa 3. */
export function Header() {
  return (
    <header className="sticky top-0 z-10 bg-page">
      <div className="wrap flex h-(--header) items-center justify-between">
        <span className="text-small font-semibold">{SITE.name}</span>
        <ThemeToggle />
      </div>
    </header>
  );
}
