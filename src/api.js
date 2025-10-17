// src/api.js

// 1️⃣ Define your backend base URL (from .env file)
const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

// 2️⃣ Export one or two helper functions to call your backend
export async function fetchListings() {
  const res = await fetch(`${API_BASE}/api/listings`)
  return await res.json()
}

export async function createListing(data) {
  const res = await fetch(`${API_BASE}/api/listings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  return await res.json()
}