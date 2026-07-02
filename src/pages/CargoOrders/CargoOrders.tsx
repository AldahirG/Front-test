import { useEffect, useMemo, useState } from 'react';
import { getUpcomingOrders } from '../../api/orders';
import { Header } from '../../components/Header/Header';
import { OrderCard } from '../../components/OrderCard/OrderCard';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { Tabs } from '../../components/Tabs/Tabs';
import type { OrderSummary, OrderTab } from '../../types/order';
import styles from './CargoOrders.module.scss';

const TABS: { key: OrderTab; label: string }[] = [
  { key: 'upcoming', label: 'Upcoming' },
  { key: 'completed', label: 'Completed' },
  { key: 'past', label: 'Past' },
];

// The mock always returns the same fixed set of orders, so tabs are derived
// from `status` (1 = assigned/upcoming, 3 = finished) plus how long ago the
// order closed, to split "recently finished" from "older" ones.
const RECENT_WINDOW_MS = 20 * 24 * 60 * 60 * 1000;

function filterByTab(orders: OrderSummary[], tab: OrderTab): OrderSummary[] {
  const now = Date.now();
  if (tab === 'upcoming') return orders.filter((o) => o.status === 1);
  if (tab === 'completed') {
    return orders.filter((o) => o.status === 3 && now - o.end_date <= RECENT_WINDOW_MS);
  }
  return orders.filter((o) => o.status === 3 && now - o.end_date > RECENT_WINDOW_MS);
}

export function CargoOrders() {
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [tab, setTab] = useState<OrderTab>('upcoming');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getUpcomingOrders()
      .then((res) => {
        if (!cancelled) setOrders(res.result);
      })
      .catch(() => {
        if (!cancelled) setError('No se pudieron cargar las órdenes.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredOrders = useMemo(() => {
    const byTab = filterByTab(orders, tab);
    if (!query.trim()) return byTab;
    const q = query.toLowerCase();
    return byTab.filter(
      (o) =>
        o.order_number.toLowerCase().includes(q) ||
        o.destinations.some((d) => d.address.toLowerCase().includes(q))
    );
  }, [orders, tab, query]);

  return (
    <div className={styles.page}>
      <Header title="Cargo Orders" />
      <Tabs tabs={TABS} active={tab} onChange={setTab} />
      <SearchBar value={query} onChange={setQuery} />

      {loading && <p className={styles.message}>Cargando órdenes…</p>}
      {error && <p className={styles.message}>{error}</p>}
      {!loading && !error && filteredOrders.length === 0 && (
        <p className={styles.message}>No hay órdenes en esta categoría.</p>
      )}

      {!loading &&
        !error &&
        filteredOrders.map((order) => <OrderCard key={order._id} order={order} />)}
    </div>
  );
}
