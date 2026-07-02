import { useEffect, useState } from 'react';
import { getOrderDetail } from '../../api/orders';
import { CollapsiblePanel } from '../../components/CollapsiblePanel/CollapsiblePanel';
import { DestinationRow } from '../../components/DestinationRow/DestinationRow';
import { DriverCard } from '../../components/DriverCard/DriverCard';
import { Header } from '../../components/Header/Header';
import type { OrderDetail } from '../../types/order';
import { formatLongDate, formatTime } from '../../utils/format';
import styles from './CargoDetails.module.scss';

export function CargoDetails() {
  const [order, setOrder] = useState<OrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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
  const steps = [...order.status_list.pickup, ...order.status_list.dropoff];

  return (
    <div className={styles.page}>
      <Header title="Cargo Details" />

      <div className={styles.content}>
        <p className={styles.reference}>Referencia {order.reference_number}</p>
        <p className={styles.orderNumber}>Order #{order.order_number}</p>

        <div className={styles.destinations}>
          {pickup && <DestinationRow destination={pickup} variant="pickup" label="Pickup" />}
          {dropoff && <DestinationRow destination={dropoff} variant="dropoff" label="Dropoff" />}
        </div>

        <DriverCard
          driverName={order.driver.nickname}
          driverThumbnail={order.driver.thumbnail}
          time={formatTime(order.start_date)}
          steps={steps}
          onTrackOrder={() => {}}
        />

        {pickup && (
          <CollapsiblePanel title="Pickup Data">
            <p>{pickup.address}</p>
            <p>
              {formatLongDate(pickup.startDate)} &middot; {formatTime(pickup.startDate)}
            </p>
            <p>{pickup.contact_info.telephone}</p>
            <p>{pickup.contact_info.email}</p>
          </CollapsiblePanel>
        )}
      </div>
    </div>
  );
}
