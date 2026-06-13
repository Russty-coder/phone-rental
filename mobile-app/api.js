import axios from "axios";

const API = "http://YOUR_IP:3000";

export const login = (data) => axios.post(`${API}/login`, data);
export const getPhones = (t) =>
  axios.get(`${API}/phones`, { headers: { Authorization: `Bearer ${t}` } });

export const rent = (data, t) =>
  axios.post(`${API}/rent`, data, { headers: { Authorization: `Bearer ${t}` } });

export const ret = (data, t) =>
  axios.post(`${API}/return`, data, { headers: { Authorization: `Bearer ${t}` } });