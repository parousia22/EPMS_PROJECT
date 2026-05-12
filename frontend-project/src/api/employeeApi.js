import apiClient from './axiosClient';

export const getEmployees = () => apiClient.get('/employees');
export const addEmployee = (data) => apiClient.post('/employees', data);
