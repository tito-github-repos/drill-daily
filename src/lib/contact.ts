// Single source of truth for Drill Daily contact details.
// Reuse this in the footer, contact page and legal pages (DRILL-15 tel:/mailto: links).
export const CONTACT = {
  brand: "Drill Daily",
  // Registered business name, used in the Privacy Policy and Terms.
  // If this is ever emptied, both pages fall back to plain "Drill Daily".
  legalEntity:
    "TITO Engineering Products & Services (a proprietorship of Kaniselvam Paraman)" as string,
  email: "drilldailyusers@gmail.com",
  emailHref: "mailto:drilldailyusers@gmail.com",
  phone: "+91 94999 53257",
  phoneHref: "tel:+919499953257",
  hours: "Monday to Friday, 9 AM to 6 PM (IST)",
  address:
    "B4, Lumiers Enclave, #5/1092, Giri Nagar Main Road, Ramapuram, Chennai 600089",
} as const;