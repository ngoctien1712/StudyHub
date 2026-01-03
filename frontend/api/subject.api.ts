import api from "./axiosInstance";

const API_URL = "/api/subjects";

export const createSubjectApi = (data: any) => {
  return api.post(API_URL, data);
};

export const getAllSubjectsApi = () => {
  return api.get(API_URL);
};

export const getSubjectByIdApi = (id: number) => {
  return api.get(`${API_URL}/${id}`);
};

export const updateSubjectApi = (id: number, data: any) => {
  return api.put(`${API_URL}/${id}`, data);
};

export const deleteSubjectApi = (id: number) => {
  return api.delete(`${API_URL}/${id}`);
};
