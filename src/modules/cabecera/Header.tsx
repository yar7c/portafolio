'use client';

import { MENU } from '@/data/sections';
import { SITE } from '@/data/site';
import styles from './Header.module.css';
import { MobileMenu } from './MobileMenu';
import { ThemeToggle } from './ThemeToggle';
import { useMenu } from './useMenu';
import { useScrollSpy } from './useScrollSpy';

const SECTION_IDS = MENU.map((section) => section.id);

export function Header() {
  const { open, toggle, close, onBlur, buttonRef, navRef } = useMenu();
  const { current, past, pick } = useScrollSpy(SECTION_IDS);

  return (
    <header className={styles.header} data-open={open || undefined} data-past={past || undefined} onBlur={onBlur}>
      <div className="wrap flex min-h-[calc(var(--header)-1px)] flex-wrap items-center gap-1">
        <a
          className="mr-auto flex min-h-11 min-w-11 flex-none items-center text-small font-semibold"
          href="#inicio"
          aria-label={`${SITE.name}, inicio`}
        >
          {SITE.name}
        </a>
        <MobileMenu
          open={open}
          current={current}
          buttonRef={buttonRef}
          navRef={navRef}
          onToggle={toggle}
          onPick={(index) => {
            pick(index);
            close();
          }}
        />
        <ThemeToggle />
      </div>
    </header>
  );
}
