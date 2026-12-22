// Every message sent from a form on the website goes to the owner. hola@ keeps a copy.
export const OWNER_EMAIL = "trscmmxv@gmail.com";
export const OFFICE_EMAIL = "hola@truenosports.com";

// BUILD-SPEC.md §7.3 — state coordinator addresses for /api/enquiry notifications.
// All four point at hola@truenosports.com for now; update per state once coordinators are assigned.
export const STATE_COORDINATOR_EMAIL: Record<string, string> = {
  CG: "hola@truenosports.com",
  MP: "hola@truenosports.com",
  MH: "hola@truenosports.com",
  OD: "hola@truenosports.com",
};
