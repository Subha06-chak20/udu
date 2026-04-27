export interface Visitor {
  visitor_id: string;
  name: string;
  email: string;
  phone: string;
  registered_at: string;
}

export interface Ride {
  ride_id: string;
  name: string;
  type: string;
  capacity: number;
  status: 'Operational' | 'Maintenance' | 'Closed';
  price_per_ticket: number;
}

export interface TimeSlot {
  slot_id: string;
  start_time: string;
  end_time: string;
}

export interface Booking {
  booking_id: string;
  visitor_id: string;
  visit_date: string;
  total_amount: number;
  payment_status: 'Pending' | 'Completed' | 'Failed' | 'Refunded';
  booking_timestamp: string;
}

export interface BookingRide {
  booking_id: string;
  ride_id: string;
  slot_id: string;
  quantity: number;
}

export interface Feedback {
  feedback_id: string;
  visitor_id: string;
  rating: number; // 1-5
  comments: string;
  submitted_at: string;
}

// Initial Data
export const initialVisitors: Visitor[] = [
  { visitor_id: 'V001', name: 'Alice Smith', email: 'alice@example.com', phone: '555-0101', registered_at: '2023-10-01T10:00:00Z' },
  { visitor_id: 'V002', name: 'Bob Jones', email: 'bob@example.com', phone: '555-0102', registered_at: '2023-10-02T11:30:00Z' },
  { visitor_id: 'V003', name: 'Charlie Brown', email: 'charlie@example.com', phone: '555-0103', registered_at: '2023-10-03T09:15:00Z' }
];

export const initialRides: Ride[] = [
  { ride_id: 'R001', name: 'Thunder Coaster', type: 'Thrill', capacity: 24, status: 'Operational', price_per_ticket: 25 },
  { ride_id: 'R002', name: 'Ferris Wheel', type: 'Family', capacity: 60, status: 'Operational', price_per_ticket: 15 },
  { ride_id: 'R003', name: 'Haunted Mansion', type: 'Dark Ride', capacity: 20, status: 'Maintenance', price_per_ticket: 20 },
  { ride_id: 'R004', name: 'Splash Mountain', type: 'Water', capacity: 16, status: 'Operational', price_per_ticket: 30 }
];

export const initialTimeSlots: TimeSlot[] = [
  { slot_id: 'S1', start_time: '10:00', end_time: '11:00' },
  { slot_id: 'S2', start_time: '11:00', end_time: '12:00' },
  { slot_id: 'S3', start_time: '12:00', end_time: '13:00' },
  { slot_id: 'S4', start_time: '13:00', end_time: '14:00' },
  { slot_id: 'S5', start_time: '15:00', end_time: '16:00' },
];

export const initialBookings: Booking[] = [
  { booking_id: 'B001', visitor_id: 'V001', visit_date: '2023-10-15', total_amount: 50, payment_status: 'Completed', booking_timestamp: '2023-10-10T14:20:00Z' },
  { booking_id: 'B002', visitor_id: 'V002', visit_date: '2023-10-16', total_amount: 45, payment_status: 'Completed', booking_timestamp: '2023-10-11T09:05:00Z' }
];

export const initialBookingRides: BookingRide[] = [
  { booking_id: 'B001', ride_id: 'R001', slot_id: 'S1', quantity: 2 },
  { booking_id: 'B002', ride_id: 'R002', slot_id: 'S3', quantity: 3 }
];

export const initialFeedback: Feedback[] = [
  { feedback_id: 'F001', visitor_id: 'V001', rating: 5, comments: 'Amazing roller coaster!', submitted_at: '2023-10-15T18:00:00Z' },
  { feedback_id: 'F002', visitor_id: 'V002', rating: 4, comments: 'Long lines but fun', submitted_at: '2023-10-16T17:30:00Z' }
];
