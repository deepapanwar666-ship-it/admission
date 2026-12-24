export const SITE = {
  name: "Admission Desk",
  shortName: "Admission Desk",
  tagline: "Admission Counselling & Placement Guidance",
  description:
    "Independent admission counselling for students exploring UPES and Uttaranchal University, with course selection, eligibility, scholarship, and application guidance.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/$/, ""),
  locale: "en_IN",
  city: "Dehradun",
  region: "Uttarakhand",
  country: "India",
  phone: "+91 82736 25802",
  whatsapp: "918273625802",
  email: "deepapanwar666@gmail.com",
  proprietor: "Deepa Panwar",
  udyamNumber: "UDYAM-UK-05-0153516",
  address: {
    street: "First Floor, Paradise Tower, opposite Anandam, near Mahent Indresh Hospital,Chamanpuri, Patel Nagar,",
    locality: "Dehradun",
    region: "Uttarakhand",
    postalCode: "248001",
    country: "IN",
    formatted:
      "First Floor, Paradise Tower, opposite Anandam, near Mahent Indresh Hospital, Chamanpuri, Patel Nagar, Dehradun, Uttarakhand 248001",
  },
  social: {
    instagram: "https://instagram.com/admissiondesk",
    facebook: "https://facebook.com/admissiondesk",
    youtube: "https://youtube.com/@admissiondesk",
    linkedin: "https://linkedin.com/company/admissiondesk",
  },
  founded: "2020",
} as const;

/** Google Ads / policy-safe CTA — opens counselling popup, not a direct application. */
export const CTA_BOOK_COUNSELLING = "Submit Now" as const;


export const PAGE_CONTACTS = {
  home: {
    phone: "+91 82736 25802",
    whatsapp: "918273625802",
  },
  uttaranchal: {
    phone: "+91 82736 25802",
    whatsapp: "918273625802",
  },
  graphicEra: {
    phone: "+91 8923653948",
    whatsapp: "918923653948",
  },
  devBhoomi: {
    phone: "+91 6397-398464",
    whatsapp: "916397398464",
  },
  upes: {
  phone: "+91 8266963048",
  whatsapp: "918266963048",
},
} as const;

export const ANALYTICS = {
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
  gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
  // Hardcoded intentionally — do NOT read from env, so a stale hosting variable
  // (e.g. the old AW-7670236737) can never override the correct conversion.
  googleAdsId: "",
  googleAdsConversionLabel: "",
} as const;
