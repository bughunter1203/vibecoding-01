import { InputHTMLAttributes, forwardRef } from 'react';
import styles from './styles.module.css';

type ToggleVariant = 'primary' | 'secondary' | 'tertiary';
type ToggleSize = 'small' | 'medium' | 'large';
type ToggleTheme = 'light' | 'dark';

interface ToggleProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  variant?: ToggleVariant;
  size?: ToggleSize;
  theme?: ToggleTheme;
}

const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      theme = 'light',
      className = '',
      ...props
    },
    ref
  ) => {
    const toggleClass = [
      styles.toggle,
      styles[`variant-${variant}`],
      styles[`size-${size}`],
      styles[`theme-${theme}`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <label className={toggleClass}>
        <input
          ref={ref}
          type="checkbox"
          className={styles.input}
          {...props}
        />
        <span className={styles.slider}>
          <span className={styles.handle} />
        </span>
      </label>
    );
  }
);

Toggle.displayName = 'Toggle';

export default Toggle;
