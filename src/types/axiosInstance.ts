import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:5103/api', // твой ASP.NET Core backend
  withCredentials: false,
});

export default axiosInstance;