import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

/* Add Token Automatically */
api.interceptors.request.use(

  (config) => {

    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },

  (error) => Promise.reject(error)
);

/* =========================
   AUTH APIs
========================= */

export const loginAdmin = async (credentials) => {

  const response = await api.post(
    '/auth/login',
    credentials
  );

  return response.data;
};

/* =========================
   LEAD APIs
========================= */

export const createLead = async (leadData) => {

  const response = await api.post(
    '/leads',
    leadData
  );

  return response.data;
};

export const getLeads = async (
  queryString = ''
) => {

  const url = queryString
    ? `/leads?${queryString}`
    : '/leads';

  const response = await api.get(url);

  return response.data;
};

export const getLeadById = async (id) => {

  const response = await api.get(
    `/leads/${id}`
  );

  return response.data;
};

export const updateLead = async (
  id,
  updateData
) => {

  const response = await api.put(
    `/leads/${id}`,
    updateData
  );

  return response.data;
};

export const deleteLead = async (id) => {

  const response = await api.delete(
    `/leads/${id}`
  );

  return response.data;
};

export default api;