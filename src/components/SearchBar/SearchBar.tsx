import { SearchIcon } from '../Icons/Icons';
import styles from './SearchBar.module.scss';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({ value, onChange, placeholder = '' }: SearchBarProps) {
  return (
    <div className={styles.searchBar}>
      <SearchIcon className={styles.icon} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Buscar"
      />
    </div>
  );
}
