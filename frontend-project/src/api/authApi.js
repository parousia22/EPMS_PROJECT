import apiClient from './axiosClient';

export const loginUser = (data) => apiClient.post('/auth/login', data);
export const logoutUser = () => apiClient.post('/auth/logout');
export const getMe = () => apiClient.get('/auth/me');
export const registerUser = (data) => apiClient.post('/auth/register', data);
