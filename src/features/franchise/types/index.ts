/** [ISO code, country name, dial code without +] */
export type CountryTuple = readonly [iso: string, name: string, dial: string];

export interface Country {
  iso: string;
  name: string;
  dial: string;
  region: string;
}

/** Form state of the franchise inquiry page. */
export interface FranchiseFormData {
  territoryCountry: string;
  firstName: string;
  lastName: string;
  email: string;
  contactPlatform: string;
  otherContactPlatform: string;
  phone: string;
}

/**
 * Body sent to POST /franchise-leads.
 * NOTE: inferred from what the frontend sends today (no backend DTO was provided).
 */
export interface FranchiseLeadPayload extends FranchiseFormData {
  fullName: string;
  country: string;
}
