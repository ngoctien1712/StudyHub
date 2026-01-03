import api from "./axiosInstance";

const API_URL = "/api/users";

export const getAllUsersApi = () => {
  return api.get(API_URL);
};

export const getUserByIdApi = (id: number) => {
  return api.get(`${API_URL}/${id}`);
};

export const createUserApi = (data: any) => {
  return api.post(API_URL, data);
};

export const updateUserApi = (id: number, data: any) => {
  return api.put(`${API_URL}/${id}`, data);
};

export const deleteUserApi = (id: number) => {
  return api.delete(`${API_URL}/${id}`);
};

export const getAllTeachersApi = () => {
  return api.get(`${API_URL}/teachers`);
};

export const getRoleByUserIdApi = (userId: number) => {
  console.log("[API] GET", `${API_URL}/${userId}/role`);
  return api.get(`${API_URL}/${userId}/role`);
};
