export interface Destination {
  address: string;
  start_date: number;
  end_date: number;
  nickname: string;
  show_navigation: boolean;
}

export interface OrderSummary {
  _id: string;
  status: number;
  order_number: string;
  type: string;
  destinations: Destination[];
  start_date: number;
  end_date: number;
  is_today: boolean;
  status_string: string;
  status_class: string;
  driver_thumbnail: string | null;
}

export interface OrdersUpcomingResponse {
  status: number;
  result: OrderSummary[];
}

export interface StatusStep {
  active: boolean;
  status: string;
}

export interface OrderDestinationDetail {
  lat: number;
  lng: number;
  address: string;
  startDate: number;
  endDate?: number;
  zip_code: number;
  contact_info: {
    name: string;
    telephone: string;
    email: string;
    country_code: string;
    rfc: string;
  };
  status: number;
  status_string: string;
  status_class: string;
}

export interface OrderDetail {
  _id: string;
  reference_number: string;
  order_number: string;
  status: number;
  completion_percentage: number;
  start_date: number;
  end_date: number;
  driver: {
    _id: string;
    nickname: string;
    telephone: string;
    email: string;
    thumbnail: string;
  };
  status_list: {
    pickup: StatusStep[];
    dropoff: StatusStep[];
  };
  destinations: OrderDestinationDetail[];
}

export interface OrderDetailResponse {
  status: number;
  result: OrderDetail;
}

export type OrderTab = 'upcoming' | 'completed' | 'past';
