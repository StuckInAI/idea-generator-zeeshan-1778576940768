import { clsx } from 'clsx';
import styles from './Input.module.css';

export type InputProps = {
  label?: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  minLength?: number;
  maxLength?: number;
  autoComplete?: string;
};

export default function Input({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  className,
  required,
  disabled,
  minLength,
  maxLength,
  autoComplete,
}: InputProps) {
  return (
    <div className={clsx(styles.group, className)}>
      {label && <label className={styles.label}>{label}{required && <span className={styles.required}> *</span>}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        minLength={minLength}
        maxLength={maxLength}
        autoComplete={autoComplete}
        className={clsx(styles.input, error && styles.error)}
      />
      {error && <p className={styles.errorMsg}>{error}</p>}
    </div>
  );
}
