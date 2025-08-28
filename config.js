// Global configuration for the Cupicsart IT Shop
const APP_CONFIG = {
  // Currency settings for Malawian Kwacha (MWK)
  currency: {
    locale: "en-MW", // Locale for formatting (e.g., en-US, en-GB, en-MW)
    code: "MWK", // ISO 4217 currency code
  },
  // Business operating hours
  // Days are 0-indexed (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
  // open and close hours are 24-hour format (e.g., 9 for 9 AM, 17 for 5 PM)
  // Use -1 for open and close if the business is closed on that day
  businessHours: {
    days: [
      { open: -1, close: -1 }, // Sunday: Closed
      { open: 9, close: 20 }, // Monday: 9 AM - 8 PM
      { open: 9, close: 20 }, // Tuesday: 9 AM - 8 PM
      { open: 9, close: 20 }, // Wednesday: 9 AM - 8 PM
      { open: 9, close: 20 }, // Thursday: 9 AM - 8 PM
      { open: 9, close: 20 }, // Friday: 9 AM - 8 PM
      { open: 9, close: 20 }, // Saturday: 9 AM - 8 PM
    ],
  },
  // Contact information
  contact: {
    phone: "265992260985",
    email: "cupicsart@gmail.com",
    whatsapp: "265992260985",
    facebook: "https://facebook.com/cupicsart",
    instagram: "https://instagram.com/cupicsart",
  },
  // Supabase configuration (replace with your actual Supabase project details)
  // If these are not set, the application will use local dummy data.
  supabase: {
    url: "YOUR_SUPABASE_URL", // e.g., "https://abcdefghijk.supabase.co"
    anon_key: "YOUR_SUPABASE_ANON_KEY", // e.g., "eyJhbGciOiJIUzI1Ni..."
  },
}

export { APP_CONFIG }
