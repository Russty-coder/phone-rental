import axios from "axios";

const API = "http://YOUR_IP:3000";

export const login = (d) => axios.post(`${API}/login`, d);
export const getPhones = (t) =>
  axios.get(`${API}/phones`, { headers: { Authorization: `Bearer ${t}` } });

export const addPhone = (d, t) =>
  axios.post(`${API}/phones`, d, { headers: { Authorization: `Bearer ${t}` } });