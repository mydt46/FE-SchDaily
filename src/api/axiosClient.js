import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8090/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10s timeout
});

// Request Interceptor: Attach token if available
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Handle cases where token already includes 'Bearer ' or is just the raw JWT
      if (token.startsWith('Bearer ')) {
        config.headers.Authorization = token;
      } else {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Parse error messages according to backend contract
axiosClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    let errorMessage = 'An unexpected error occurred.';
    
    if (error.response && error.response.data) {
      const data = error.response.data;
      // Backend error model: { message: "Error message", status: 400, path: "...", timestamp: "..." }
      if (data.message) {
        errorMessage = data.message;
      } else if (typeof data === 'string') {
        errorMessage = data;
      }
    } else if (error.message) {
      errorMessage = error.message;
    }
    
    // Attach error message custom field for components to read easily
    const parsedError = new Error(errorMessage);
    parsedError.status = error.response ? error.response.status : null;
    parsedError.originalError = error;
    parsedError.response = error.response;
    
    return Promise.reject(parsedError);
  }
);

export default axiosClient;
