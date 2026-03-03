export const API_URL = {
  root: (url = "") => `${url ? url : ""}`,

  auth: (url = "") => API_URL.root(`/auth/${url}`),
  users: (url = "") => API_URL.root(`/users/${url}`),
  providers: (url = "") => API_URL.root(`/providers/${url}`),
  reviews: (url = "") => API_URL.root(`/reviews/${url}`),
  statistics: (url = "") => API_URL.root(`/statistics/${url}`),
}
