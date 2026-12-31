import axios from 'axios';

const api = axios.create({
  baseURL: 'https://vocab-builder-backend.p.goit.global/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export type SignUpType = {
  name: string;
  email: string;
  password: string;
};

export type SignInType = {
  email: string;
  password: string;
};

export type StatisticsResponse = { totalCount: number };

export async function signup(data: SignUpType) {
  const response = await api.post('/users/signup', data);

  return response.data;
}

export async function signin(data: SignInType) {
  const response = await api.post('/users/signin', data);

  return response.data;
}

export async function getStatistics(): Promise<StatisticsResponse> {
  const response = await api.get('/words/statistics');
  return response.data;
}
