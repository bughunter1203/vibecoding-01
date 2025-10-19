import { InputHTMLAttributes, forwardRef } from 'react';
import styles from './styles.module.css';

type InputVariant = 'primary' | 'secondary' | 'tertiary';
type InputSize = 'small' | 'medium' | 'large';
type InputTheme = 'light' | 'dark';

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: InputVariant;
  size?: InputSize;
  theme?: InputTheme;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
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
    const inputClass = [
      styles.input,
      styles[`variant-${variant}`],
      styles[`size-${size}`],
      styles[`theme-${theme}`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return <input ref={ref} className={inputClass} {...props} />;
  }
);

Input.displayName = 'Input';

export default Input;
