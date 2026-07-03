import { useNavigate } from 'react-router-dom';
import { useNow } from '../../hooks/useNow';
import type { OrderSummary } from '../../types/order';
import { formatCountdown, formatDate, formatTime, shortAddress } from '../../utils/format';
import { BoxIcon, EyeIcon, PinIcon, TruckIcon } from '../Icons/Icons';
import styles from './OrderCard.module.scss';

interface OrderCardProps {
  order: OrderSummary;
}

const STATUS_DOT_COLOR: Record<string, string> = {
  'grey-dot-bg': styles.dotGrey,
  'blue-dot-bg': styles.dotBlue,
};

export function OrderCard({ order }: OrderCardProps) {
  const navigate = useNavigate();
  const [pickup, dropoff] = order.destinations;

  const needsPickup = order.status_class === 'blue-dot-bg';
  const now = useNow(needsPickup);
  const msUntilPickup = pickup ? pickup.start_date - now : 0;
  const pickupReady = msUntilPickup <= 0;

  return (
    <article className={styles.group}>
      <p className={styles.orderTitle}>Order #{order.order_number}</p>

      <div className={styles.card}>
        <div className={styles.typeRow}>
          <div className={styles.typeInfo}>
            <span className={styles.typeIcon}>
              <BoxIcon size={16} />
            </span>
            <span className={styles.typeLabel}>{order.type}</span>
          </div>
          <div className={styles.status}>
            <span className={`${styles.dot} ${STATUS_DOT_COLOR[order.status_class] ?? ''}`} />
            {order.status_string}
          </div>
        </div>

        {pickup && (
          <div className={styles.destinationRow}>
            <span className={styles.destIcon}>
              <TruckIcon size={16} />
            </span>
            <div className={styles.destInfo}>
              <p className={styles.destAddress}>{shortAddress(pickup.address)}</p>
            </div>
            <div className={styles.destTime}>
              <p>{formatDate(pickup.start_date)}</p>
              <p>{formatTime(pickup.start_date)}</p>
            </div>
          </div>
        )}

        {dropoff && (
          <div className={styles.destinationRow}>
            <span className={styles.destIcon}>
              <PinIcon size={16} />
            </span>
            <div className={styles.destInfo}>
              <p className={styles.destAddress}>{shortAddress(dropoff.address)}</p>
            </div>
            <div className={styles.destTime}>
              <p>{formatDate(dropoff.end_date)}</p>
              <p>{formatTime(dropoff.end_date)}</p>
            </div>
          </div>
        )}

        <div className={styles.actions}>
          {needsPickup && (
            <button
              className={pickupReady ? styles.primaryButton : styles.countdownButton}
              disabled={!pickupReady}
              onClick={() => pickupReady && console.log('Navegar')}
            >
              {pickupReady ? 'Its time for pickup' : `Start pickup in ${formatCountdown(msUntilPickup)}`}
            </button>
          )}
          <button className={styles.primaryButton} onClick={() => navigate(`/orders/${order._id}`)}>
            Resume <EyeIcon size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
