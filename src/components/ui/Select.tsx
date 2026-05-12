import { clsx } from 'clsx';
import styles from './Select.module.css';

export type SelectProps = {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options?: { value: string; label: string }[];
  children?: React.ReactNode;
  error?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
};

export default function Select({
  label,
  value,
  onChange,
  options,
  children,
  error,
  className,
  required,
  disabled,
}: SelectProps) {
  return (
    <div className={clsx(styles.group, className)}>
      {label && <label className={styles.label}>{label}{required && <span className={styles.required}> *</span>}</label>}
      <select
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={clsx(styles.select, error && styles.error)}
      >
        {children ?? options?.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className={styles.errorMsg}>{error}</p>}
    </div>
  );
}
