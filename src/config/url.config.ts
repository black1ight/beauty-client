export const PUBLIC_URL = {
  root: (url = "") => `${url ? url : ""}`,

  home: () => PUBLIC_URL.root("/"),
  auth: () => PUBLIC_URL.root("/auth"),
  providers: (query = "") => PUBLIC_URL.root(`/providers${query}`),

  provider: (providerSlug = "") => PUBLIC_URL.root(`/provider/${providerSlug}`),
}

export const PROVIDER_URL = {
  root: (url = "") => `/provider${url ? url : ""}`,
  dashboard: () => PROVIDER_URL.root("/dashboard"),

  home: () => PROVIDER_URL.root("/"),
}

export const CLIENT_URL = {
  root: (url = "") => `/client${url ? url : ""}`,
  home: () => CLIENT_URL.root(""),
  appointments: () => CLIENT_URL.root("/appointments"),
  profile: () => CLIENT_URL.root("/profile"),
}

export const SERVICE_URL = {
  root: (url = "") => `/service${url ? url : ""}`,

  home: () => SERVICE_URL.root(""),
  services: () => SERVICE_URL.root("/services"),
  serviceCreate: () => SERVICE_URL.root("/services/create"),
  serviceEdit: (id = "") => SERVICE_URL.root(`/services/${id}`),
  reviews: () => SERVICE_URL.root("/reviews"),
  inquiries: () => SERVICE_URL.root("/inquiries"),
  inquiry: (inquiryId = "") => SERVICE_URL.root(`/inquiries/${inquiryId}`),
  settings: () => SERVICE_URL.root("/settings"),
}

export const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL
