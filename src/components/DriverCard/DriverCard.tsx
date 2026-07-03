import type { StatusStep } from '../../types/order';
import { Avatar } from '../Avatar/Avatar';
import { StatusStepper } from '../StatusStepper/StatusStepper';
import styles from './DriverCard.module.scss';

interface DriverCardProps {
  driverName: string;
  driverThumbnail?: string | null;
  time: string;
  steps: StatusStep[];
  trackable: boolean;
  onTrackOrder: () => void;
}

export function DriverCard({
  driverName,
  driverThumbnail,
  time,
  steps,
  trackable,
  onTrackOrder,
}: DriverCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.avatarWrap}>
        <Avatar src={driverThumbnail} alt={driverName} size={64} />
      </div>
      <p className={styles.time}>{time}</p>

      <StatusStepper steps={steps} />

      <button
        className={styles.trackButton}
        disabled={!trackable}
        onClick={onTrackOrder}
      >
        Track Order
      </button>
    </div>
  );
}
