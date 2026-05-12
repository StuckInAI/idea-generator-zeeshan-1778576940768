import { clsx } from 'clsx';
import styles from './EmptyState.module.css';

export type EmptyStateProps = {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
};

export default function EmptyState({ title, description, action, className, icon }: EmptyStateProps) {
  return (
    <div className={clsx(styles.emptyState, className)}>
      {icon && <div className={styles.icon}>{icon}</div>}
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
