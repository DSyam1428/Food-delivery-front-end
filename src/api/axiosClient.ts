import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5229/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // ✅ Send cookies with every request
});

// Add request interceptor to include token and log requests
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('guestToken');
    if (token) {
      config.headers['X-XSRF-TOKEN'] = token;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (res) => {
    return res;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosClient;
