import styles from './Avatar.module.scss';

interface AvatarProps {
  src?: string | null;
  alt: string;
  size?: number;
}

function DefaultAvatarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="8" r="4" fill="currentColor" />
      <path
        d="M4 20c0-4.418 3.582-8 8-8s8 3.582 8 8"
        fill="currentColor"
      />
    </svg>
  );
}

export function Avatar({ src, alt, size = 44 }: AvatarProps) {
  const style = { width: size, height: size };

  if (!src) {
    return (
      <div className={styles.avatar} style={style}>
        <DefaultAvatarIcon />
      </div>
    );
  }

  return (
    <div className={styles.avatar} style={style}>
      <img src={src} alt={alt} />
    </div>
  );
}
