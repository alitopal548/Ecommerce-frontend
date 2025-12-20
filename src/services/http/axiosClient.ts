import axios from "axios";
import { env } from "../../app/config/env";


export const axiosClient = axios.create({
  baseURL: env.apiBaseUrl,
  withCredentials: false,
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);
