import { InputHTMLAttributes, forwardRef, useRef } from 'react';
import styles from './styles.module.css';

type SearchbarVariant = 'primary' | 'secondary' | 'tertiary';
type SearchbarSize = 'small' | 'medium' | 'large';
type SearchbarTheme = 'light' | 'dark';

interface SearchbarProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: SearchbarVariant;
  size?: SearchbarSize;
  theme?: SearchbarTheme;
  onSearch?: (value: string) => void;
}

const Searchbar = forwardRef<HTMLInputElement, SearchbarProps>(
  (
    {
      variant = 'primary',
      size = 'medium',
      theme = 'light',
      onSearch,
      className = '',
      ...props
    },
    ref
  ) => {
    const internalRef = useRef<HTMLInputElement | null>(null);

    const searchbarClass = [
      styles.searchbar,
      styles[`variant-${variant}`],
      styles[`size-${size}`],
      styles[`theme-${theme}`],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' && onSearch) {
        onSearch(e.currentTarget.value);
      }
      props.onKeyDown?.(e);
    };

    const handleIconClick = () => {
      if (onSearch) {
        const inputValue = internalRef.current?.value || '';
        onSearch(inputValue);
      }
    };

    const setRefs = (el: HTMLInputElement | null) => {
      // 내부 ref 설정
      internalRef.current = el;

      // 외부 ref 설정
      if (typeof ref === 'function') {
        ref(el);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLInputElement | null>).current = el;
      }
    };

    return (
      <div className={searchbarClass}>
        <svg
          className={styles.icon}
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          onClick={handleIconClick}
          style={{ cursor: onSearch ? 'pointer' : 'default' }}
        >
          <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
        </svg>
        <input
          ref={setRefs}
          type="text"
          className={styles.input}
          onKeyDown={handleKeyDown}
          {...props}
        />
      </div>
    );
  }
);

Searchbar.displayName = 'Searchbar';

export default Searchbar;
