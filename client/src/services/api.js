/*
 * Axios API client. Base URL comes from VITE_API_URL (see client/.env.example);
 * defaults to the local Express server in development via the Vite proxy.
 */
import axios from 'axios'

const baseURL = import.meta.env.VITE_API_URL || '/api'

export const api = axios.create({
  baseURL,
  timeout: 12000,
  headers: { 'Content-Type': 'application/json' },
})

/** Normalize an axios error into a friendly message string. */
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error?.response?.data?.message) return error.response.data.message
  if (error?.response?.data?.errors?.length) return error.response.data.errors[0].msg
  if (error?.code === 'ERR_NETWORK') return 'Network error — please check your connection.'
  return fallback
}

/* ---- Endpoints ---- */

export const journalApi = {
  list: () => api.get('/journal').then((r) => r.data),
  get: (slug) => api.get(`/journal/${slug}`).then((r) => r.data),
}

export const contactApi = {
  send: (payload) => api.post('/contact', payload).then((r) => r.data),
}

export const newsletterApi = {
  subscribe: (email) => api.post('/newsletter', { email }).then((r) => r.data),
}

export const chatApi = {
  send: ({ message, conversationId }) =>
    api.post('/chat', { message, conversationId }).then((r) => r.data),
}
