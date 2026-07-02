import { useNavigate } from 'react-router-dom';
import { BackIcon, BellIcon } from '../Icons/Icons';
import styles from './Header.module.scss';

interface HeaderProps {
  title: string;
  onBack?: () => void;
}

export function Header({ title, onBack }: HeaderProps) {
  const navigate = useNavigate();

  return (
    <header className={styles.header}>
      <button
        className={styles.iconButton}
        onClick={onBack ?? (() => navigate(-1))}
        aria-label="Regresar"
      >
        <BackIcon />
      </button>
      <h1 className={styles.title}>{title}</h1>
      <button className={styles.iconButton} aria-label="Notificaciones">
        <BellIcon />
      </button>
    </header>
  );
}
