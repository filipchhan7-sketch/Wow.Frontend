/** Form state of the event booking form (also the body sent to POST /event-bookings). */
export interface EventBookingData {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  date: string;
  guests: string;
  message: string;
}
