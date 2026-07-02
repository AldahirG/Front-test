import type { OrderDetailResponse, OrdersUpcomingResponse } from '../types/order';

const BASE_URL = 'https://129bc152-6319-4e38-b755-534a4ee46195.mock.pstmn.io';

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export function getUpcomingOrders() {
  return request<OrdersUpcomingResponse>('/orders/upcoming');
}

// The mock endpoint always resolves to the same fixed order regardless of id,
// it stands in for a future GET /orders/:id.
export function getOrderDetail() {
  return request<OrderDetailResponse>('/orders');
}
