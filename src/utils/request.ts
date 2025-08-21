import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse } from 'axios';

// 创建axios实例
const api1: AxiosInstance = axios.create({
  baseURL: 'http://codercba.com:9002/', 
  timeout: 10000, // 请求超时时间
});

const api2: AxiosInstance = axios.create({
  baseURL: 'https://music-api.gdstudio.xyz/api.php', 
  timeout: 10000, // 请求超时时间
});

// 请求拦截器
api1.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 可以在这里添加token等请求头
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器
api1.interceptors.response.use(
  (response: AxiosResponse) => {
    // 可以根据后端返回格式统一处理
    const res = response;
      return res;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// api2 拦截器
api2.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    return config;
  },
  (error) => Promise.reject(error)
  );
  
api2.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => Promise.reject(error)
);
  

export { api1, api2 };