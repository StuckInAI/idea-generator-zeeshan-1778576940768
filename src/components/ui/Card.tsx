import { clsx } from 'clsx';
import styles from './Card.module.css';

type CardPadding = 'none' | 'sm' | 'md' | 'lg';

type CardProps = {
  children: React.ReactNode;
  padding?: CardPadding;
  className?: string;
};

export default function Card({ children, padding = 'md', className }: CardProps) {
  return (
    <div className={clsx(styles.card, styles[`padding-${padding}`], className)}>
      {children}
    </div>
  );
}
