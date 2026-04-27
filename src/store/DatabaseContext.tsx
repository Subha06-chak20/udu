import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
  Visitor, Ride, TimeSlot, Booking, BookingRide, Feedback,
  initialVisitors, initialRides, initialTimeSlots, initialBookings, initialBookingRides, initialFeedback 
} from './mockDb';

interface DatabaseContextType {
  visitors: Visitor[];
  rides: Ride[];
  timeSlots: TimeSlot[];
  bookings: Booking[];
  bookingRides: BookingRide[];
  feedbacks: Feedback[];
  
  // Setters
  addVisitor: (v: Visitor) => void;
  addBooking: (b: Booking, br: BookingRide[]) => void;
  updateRideStatus: (id: string, status: Ride['status']) => void;
  addFeedback: (f: Feedback) => void;
}

const DatabaseContext = createContext<DatabaseContextType | undefined>(undefined);

export function DatabaseProvider({ children }: { children: ReactNode }) {
  const [visitors, setVisitors] = useState<Visitor[]>(initialVisitors);
  const [rides, setRides] = useState<Ride[]>(initialRides);
  const [timeSlots] = useState<TimeSlot[]>(initialTimeSlots);
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [bookingRides, setBookingRides] = useState<BookingRide[]>(initialBookingRides);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>(initialFeedback);

  // Simulated Stored Procedures / Transactions
  const addVisitor = (v: Visitor) => setVisitors(prev => [...prev, v]);
  
  const addBooking = (b: Booking, br: BookingRide[]) => {
    // Simulate ACID Transaction: Insert into Bookings and Booking_Rides atomically
    setBookings(prev => [...prev, b]);
    setBookingRides(prev => [...prev, ...br]);
  };

  const updateRideStatus = (id: string, status: Ride['status']) => {
    setRides(prev => prev.map(r => r.ride_id === id ? { ...r, status } : r));
  };

  const addFeedback = (f: Feedback) => setFeedbacks(prev => [...prev, f]);

  return (
    <DatabaseContext.Provider value={{
      visitors, rides, timeSlots, bookings, bookingRides, feedbacks,
      addVisitor, addBooking, updateRideStatus, addFeedback
    }}>
      {children}
    </DatabaseContext.Provider>
  );
}

export function useDatabase() {
  const context = useContext(DatabaseContext);
  if (!context) {
    throw new Error('useDatabase must be used within a DatabaseProvider');
  }
  return context;
}
