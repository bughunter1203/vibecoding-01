import { SelectHTMLAttributes, forwardRef } from 'react';
import styles from './styles.module.css';

type SelectboxVariant = 'primary' | 'secondary' | 'tertiary';
type SelectboxSize = 'small' | 'medium' | 'large';
type SelectboxTheme = 'light' | 'dark';

interface SelectboxProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  variant?: SelectboxVariant;
  size?: SelectboxSize;
  theme?: SelectboxTheme;
}

const Selectbox = forwardRef<HTMLSelectElement, SelectboxProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      theme = 'light',
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const wrapperClass = [
      styles.wrapper,
      styles[`variant-${variant}`],
      styles[`size-${size}`],
      styles[`theme-${theme}`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className={wrapperClass}>
        <select ref={ref} className={styles.select} {...props}>
          {children}
        </select>
        <svg
          className={styles.icon}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M7 10l5 5 5-5z" />
        </svg>
      </div>
    );
  }
);

Selectbox.displayName = 'Selectbox';

export default Selectbox;
