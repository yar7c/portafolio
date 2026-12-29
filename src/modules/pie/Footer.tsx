import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { SectionTitle } from '@/components/ui/Section';
import { SECTIONS } from '@/data/sections';
import { SITE } from '@/data/site';
import { CopyButton } from './CopyButton';
import styles from './Footer.module.css';
import { Year } from './Year';

const BUILD_YEAR = new Date().getFullYear();

/** El contacto cierra la página en un campo de tinta, con el correo como lo más grande. */
export function Footer() {
  const [user, domain] = SITE.email.split('@');
  const { id, title } = SECTIONS.contact;

  return (
    <footer id={id} className="field ink mt-(--section)" aria-labelledby={`t-${id}`}>
      <div className="wrap @container pt-[clamp(3rem,6vw,5rem)] pb-5">
        <SectionTitle id={`t-${id}`}>{title}</SectionTitle>
        <p className={`mt-4 ${styles.rise}`}>
          <a id="email" className={styles.mail} href={`mailto:${SITE.email}`}>
            {user}
            <wbr />@{domain}
          </a>
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <CopyButton text={SITE.email} targetId="email" />
          <Button variant="line" href={SITE.github} className={styles.action}>
            <Icon name="github" size={18} />
            GitHub
          </Button>
        </div>
        <p className="mt-[clamp(2.5rem,5vw,4rem)] border-t border-line pt-4 text-ui text-muted">
          © <Year built={BUILD_YEAR} /> {SITE.name}
        </p>
      </div>
    </footer>
  );
}
