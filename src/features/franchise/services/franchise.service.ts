import { submitForm } from '@/services/api';
import type { SubmissionResponse } from '@/types/api';
import type { FranchiseLeadPayload } from '@/features/franchise/types';

export const submitLead = (payload: FranchiseLeadPayload): Promise<SubmissionResponse> =>
  submitForm('/franchise-leads', payload, 'WP');
