import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://quiz-hosting.onrender.com/api",
});

api.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default api;


//We use Axios interceptors to attach JWT tokens automatically to every request.
//This file creates a pre-configured axios instance used by all API files.