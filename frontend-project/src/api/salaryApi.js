import apiClient from './axiosClient';

export const getSalaries = () => apiClient.get('/salaries');
export const addSalary = (data) => apiClient.post('/salaries', data);
export const updateSalary = (id, data) => apiClient.put(`/salaries/${id}`, data);
export const deleteSalary = (id) => apiClient.delete(`/salaries/${id}`);
