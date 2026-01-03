import api from "./axiosInstance";

const API_URL = "/api/registercourse";

export const RegisterCourseAPI = {
  createForAll: (data: {
    begin_register: string;
    end_register: string;
    year: number;
    semester: number;
  }) => {
    console.log("[API] POST", API_URL, data);
    return api.post(API_URL, data);
  },

  getAll: () => {
    console.log("[API] GET", API_URL);
    return api.get(API_URL);
  },

  updateRegisterTime: (data: {
    begin: string;
    end: string;
    newBegin: string;
    newEnd: string;
  }) => {
    console.log("[API] PUT", `${API_URL}/update-time`, data);
    console.log("[API BODY]", JSON.stringify(data, null, 2));
    return api.put(`${API_URL}/update-time`, data);
  },

  getMyRegisterCourse: () => {
    console.log("[API] GET", `${API_URL}/me`);
    return api.get(`${API_URL}/me`);
  },

  getById: (id: number) => {
    console.log("[API] GET", `${API_URL}/${id}`);
    return api.get(`${API_URL}/${id}`);
  },

};
