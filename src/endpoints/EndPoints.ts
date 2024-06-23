export const API = {
  // auth admin
  REFRESH_TOKEN: "/admin/auth/refresh-token",
  SIGN_IN: "/admin/auth/signin",

  // users
  USERS: "/admin/users",

  // Businesses
  BUSINESS: "/admin/service-providers",

  // activity
  ADD_ACTIVITY: "/activity",
  ACTIVITIES: "/activity/activities",
  ACTIVITY_PRESIGNED_URL: "/activity/pre-signed-url",

  // contact-form/admin
  CONTACT_FORM: "/contact-form/admin",

  // area
  NEW_COUNTRIES: "/area/countries",
  COUNTRIES: "/area/countries/user",

  NEW_CITIES: "/area/cities",
  CITIES: "/area/cities/user",
};

export const MAPAPI = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
