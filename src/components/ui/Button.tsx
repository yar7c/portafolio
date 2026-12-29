import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

type ButtonProps = {
  /** La acción principal va rellena; la secundaria, con borde. */
  variant?: 'solid' | 'line';
  children: ReactNode;
} & (
  | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
  | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
);

/** Un botón o, si lleva `href`, un enlace con la misma forma. */
export function Button({ variant = 'solid', className, children, ...props }: ButtonProps) {
  const classes = [styles.button, variant === 'line' && styles.line, className].filter(Boolean).join(' ');

  if (props.href !== undefined) {
    return (
      <a {...props} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" {...props} className={classes}>
      {children}
    </button>
  );
}
