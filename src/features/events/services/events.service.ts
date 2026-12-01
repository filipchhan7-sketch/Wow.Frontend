import { submitForm } from '@/services/api';
import type { SubmissionResponse } from '@/types/api';
import type { EventBookingData } from '@/features/events/types';

export const submitEventBooking = (payload: EventBookingData): Promise<SubmissionResponse> =>
  submitForm('/event-bookings', payload, 'EV');
