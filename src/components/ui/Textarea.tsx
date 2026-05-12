import { clsx } from 'clsx';
import styles from './Textarea.module.css';

type TextareaProps = {
  label?: string;
  name?: string;
  value?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  required?: boolean;
  disabled?: boolean;
  error?: string;
  className?: string;
  rows?: number;
};

export default function Textarea({
  label,
  name,
  value,
  placeholder,
  onChange,
  required,
  disabled,
  error,
  className,
  rows = 4,
}: TextareaProps) {
  return (
    <div className={clsx(styles.wrapper, className)}>
      {label && <label className={styles.label} htmlFor={name}>{label}</label>}
      <textarea
        id={name}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        required={required}
        disabled={disabled}
        rows={rows}
        className={clsx(styles.textarea, error && styles.textareaError)}
      />
      {error && <p className={styles.error}>{error}</p>}
    </div>
  );
}
