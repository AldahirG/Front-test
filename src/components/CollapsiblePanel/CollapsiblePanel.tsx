import { useState, type ReactNode } from 'react';
import { ChevronIcon } from '../Icons/Icons';
import styles from './CollapsiblePanel.module.scss';

interface CollapsiblePanelProps {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export function CollapsiblePanel({ title, children, defaultOpen = true }: CollapsiblePanelProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={styles.panel}>
      <button className={styles.header} onClick={() => setOpen((prev) => !prev)}>
        <span>{title}</span>
        <ChevronIcon className={open ? styles.chevronOpen : styles.chevron} />
      </button>
      {open && <div className={styles.body}>{children}</div>}
    </div>
  );
}
