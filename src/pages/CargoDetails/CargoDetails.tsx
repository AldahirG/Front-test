import { useEffect, useState } from 'react';
import { getOrderDetail } from '../../api/orders';
import { CollapsiblePanel } from '../../components/CollapsiblePanel/CollapsiblePanel';
import { DestinationRow } from '../../components/DestinationRow/DestinationRow';
import { DriverCard } from '../../components/DriverCard/DriverCard';
import { Header } from '../../components/Header/Header';
import type { OrderDetail } from '../../types/order';
import { formatLongDate, formatTime } from '../../utils/format';
import styles from './CargoDetails.module.scss';

type Selection = 'pickup' | 'dropoff';

const TRACKABLE_STATUS_THRESHOLD = 3;

export function CargoDetails() {
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Selection>('pickup');

  useEffect(() => {
    let cancelled = false;

    getOrderDetail()
      .then((res) => {
        if (!cancelled) setOrder(res.result);
      })
      .catch(() => {
        if (!cancelled) setError('No se pudo cargar la orden.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className={styles.page}>
        <Header title="Cargo Details" />
        <p className={styles.message}>Cargando orden…</p>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className={styles.page}>
        <Header title="Cargo Details" />
        <p className={styles.message}>{error ?? 'Orden no encontrada.'}</p>
      </div>
    );
  }

  const [pickup, dropoff] = order.destinations;
  const activeDestination = selected === 'pickup' ? pickup : dropoff;
  const steps = order.status_list[selected];
  const canTrack = order.status >= TRACKABLE_STATUS_THRESHOLD;

  return (
    <div className={styles.page}>
      <Header title="Cargo Details" />

      <div className={styles.content}>
        <p className={styles.reference}>Referencia {order.reference_number}</p>
        <p className={styles.orderNumber}>Order #{order.order_number}</p>

        <div className={styles.destinations}>
          {pickup && (
            <DestinationRow
              destination={pickup}
              variant="pickup"
              label="Pickup"
              active={selected === 'pickup'}
              onClick={() => setSelected('pickup')}
            />
          )}
          {dropoff && (
            <DestinationRow
              destination={dropoff}
              variant="dropoff"
              label="Dropoff"
              active={selected === 'dropoff'}
              onClick={() => setSelected('dropoff')}
            />
          )}
        </div>

        {activeDestination && (
          <>
            <DriverCard
              driverName={order.driver.nickname}
              driverThumbnail={order.driver.thumbnail}
              time={formatTime(activeDestination.startDate)}
              steps={steps}
              trackable={canTrack}
              onTrackOrder={() => canTrack && console.log('Track Order')}
            />

            <CollapsiblePanel title={selected === 'pickup' ? 'Pickup Data' : 'Dropoff Data'}>
              <p>{activeDestination.address}</p>
              <p>
                {formatLongDate(activeDestination.startDate)} &middot;{' '}
                {formatTime(activeDestination.startDate)}
              </p>
              <p>{activeDestination.contact_info.telephone}</p>
              <p>{activeDestination.contact_info.email}</p>
            </CollapsiblePanel>
          </>
        )}
      </div>
    </div>
  );
}
