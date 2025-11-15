import axios from 'axios';

export const http = axios.create({
  baseURL: '/',
  timeout: 15000,
});

http.interceptors.response.use(
  (res) => res,
  (err) => Promise.reject(err)
);

export default http;

