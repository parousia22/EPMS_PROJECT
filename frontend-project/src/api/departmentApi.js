import apiClient from './axiosClient';

export const getDepartments = () => apiClient.get('/departments');
export const addDepartment = (data) => apiClient.post('/departments', data);
