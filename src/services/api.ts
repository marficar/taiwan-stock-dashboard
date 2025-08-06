import axios from 'axios';

// API配置
const API_BASE_URL = 'https://api.finmindtrade.com/api/v4/data';
const API_TOKEN = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkYXRlIjoiMjAyNS0wOC0wNSAxNzoyNDowNiIsInVzZXJfaWQiOiJtYXJmaWNhciIsImlwIjoiMTE5LjIzNy4yNTUuMTI0IiwiZXhwIjoxNzU0OTkwNjQ2fQ.BtaQaNLE8_qJjMVVWp4UM2U3BRtWD38XUva-igw5Wek';

// 创建axios实例
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${API_TOKEN}`,
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.url, config.params);
    return config;
  },
  (error) => {
    console.error('Request Error:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.data);
    return response.data;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// 股票API接口定义
export interface StockInfo {
  stock_id: string;
  stock_name: string;
  industry_category: string;
  type: string;
  date: string;
}

export interface StockMonthRevenue {
  date: string;
  stock_id: string;
  country: string;
  revenue: number;
  revenue_month: number;
  revenue_year: number;
  stock_name?: string;
}

export interface ApiResponse<T> {
  msg: string;
  status: number;
  data: T[];
}

// API服务接口
export const stockApiService = {
  // 获取台湾股票信息
  getTaiwanStockInfo: async (params?: {
    data_id?: string;
    start_date?: string;
    end_date?: string;
  }): Promise<ApiResponse<StockInfo>> => {
    const response = await api.get('', {
      params: {
        dataset: 'TaiwanStockInfo',
        ...params,
      },
    });
    return response as unknown as ApiResponse<StockInfo>;
  },

  // 获取台湾股票月营收数据
  getTaiwanStockMonthRevenue: async (params: {
    data_id: string;
    start_date?: string;
    end_date?: string;
  }): Promise<ApiResponse<StockMonthRevenue>> => {
    const response = await api.get('', {
      params: {
        dataset: 'TaiwanStockMonthRevenue',
        ...params,
      },
    });
    return response as unknown as ApiResponse<StockMonthRevenue>;
  },

  // 搜索股票信息
  searchStockInfo: async (stockId: string): Promise<ApiResponse<StockInfo>> => {
    return stockApiService.getTaiwanStockInfo({
      data_id: stockId,
    });
  },

  // 获取指定股票的月营收数据
  getStockMonthRevenue: async (
    stockId: string,
    startDate?: string,
    endDate?: string
  ): Promise<ApiResponse<StockMonthRevenue>> => {
    return stockApiService.getTaiwanStockMonthRevenue({
      data_id: stockId,
      start_date: startDate,
      end_date: endDate,
    });
  },
};

// 保持原有的apiService以便向后兼容
export const apiService = {
  ...stockApiService,
  // 原有的示例接口
  getUsers: () => api.get('/users'),
  getUser: (id: number) => api.get(`/users/${id}`),
  createUser: (userData: any) => api.post('/users', userData),
  updateUser: (id: number, userData: any) => api.put(`/users/${id}`, userData),
  deleteUser: (id: number) => api.delete(`/users/${id}`),
  getPosts: () => api.get('/posts'),
};

export default api;