import axios from "axios";

const BASE = "http://127.0.0.1:8000";

export const getBooks = () => axios.get(`${BASE}/books/`);

export const deleteBook = (id) =>
  axios.delete(`${BASE}/books/${id}/delete/`);

export const createBook = (data) => {
  return axios.post(`${BASE}/books/create/`, data);
};


export const updateBook = (id, data) => {
  return axios.put(`${BASE}/books/${id}/update/`, data);
};
