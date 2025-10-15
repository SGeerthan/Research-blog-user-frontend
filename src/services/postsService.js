import axios from "axios";

// Use relative API in production (Netlify will proxy via public/_redirects)
// Fallback to env or absolute during local dev if needed
const API = import.meta?.env?.VITE_API_BASE
  ? `${import.meta.env.VITE_API_BASE}/api/posts`
  : "/api/posts";

// Configure axios defaults
axios.defaults.headers.common['Accept'] = 'application/json';
axios.defaults.headers.common['Content-Type'] = 'application/json';

// Get all posts
export const getPosts = () => {
  console.log('Making API call to:', API);
  return axios.get(API)
    .then(response => {
      console.log('API Response:', response);
      return response;
    })
    .catch(error => {
      console.error('API Error:', error);
      throw error;
    });
};

// Create a post
export const createPost = (formData, token) =>
  axios.post(API, formData, {
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
  });

// Delete a post
export const deletePost = (id, token) =>
  axios.delete(`${API}/${id}`, { headers: { Authorization: `Bearer ${token}` } });

// Update a post
export const updatePost = (id, data, token) =>
  axios.put(`${API}/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });
