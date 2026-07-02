import type { OrderDestinationDetail } from '../../types/order';
import { PinIcon, TruckIcon } from '../Icons/Icons';
import styles from './DestinationRow.module.scss';

interface DestinationRowProps {
  destination: OrderDestinationDetail;
  variant: 'pickup' | 'dropoff';
  label: string;
}

const STATUS_DOT: Record<string, string> = {
  'blue-dot-bg': styles.dotBlue,
  'grey-dot-bg': styles.dotGrey,
};

export function DestinationRow({ destination, variant, label }: DestinationRowProps) {
  const [city, ...rest] = destination.address.split(',');

  return (
    <div className={styles.row}>
      <span className={`${styles.icon} ${variant === 'dropoff' ? styles.iconMuted : ''}`}>
        {variant === 'pickup' ? <TruckIcon size={16} /> : <PinIcon size={16} />}
      </span>

      <div className={styles.info}>
        <p className={styles.label}>{label}</p>
        <p className={styles.city}>{city}</p>
        <p className={styles.address}>{rest.join(',').trim()}</p>
      </div>

      <div className={styles.status}>
        <span className={`${styles.dot} ${STATUS_DOT[destination.status_class] ?? ''}`} />
        {destination.status_string}
      </div>
    </div>
  );
}
