import api from "./axiosInstance";

const API_URL = "/api/course";

export const getAllCoursesAdminApi = async() => {
  return await api.get(`${API_URL}/admin/all`);
};

export const getCourseByIdAdminApi = (id: number) => {
  return api.get(`${API_URL}/admin/${id}`);
};

export const createCourseApi = (data: any) => {
  return api.post(API_URL, data);
};

export const updateCourseApi = (id: number, data: any) => {
  return api.put(`${API_URL}/${id}`, data);
};

export const deleteCourseApi = (id: number) => {
  return api.delete(`${API_URL}/${id}`);
};

export const getAllCoursesStudentApi = () => {
  return api.get(`${API_URL}/student/all`);
};

export const getCourseByIdStudentApi = (id: number) => {
  return api.get(`${API_URL}/student/${id}`);
};

export const getCoursesForStudentApi = async() => {
  return await api.get(`${API_URL}/student/courses`);
};

export const getMyAssignedCoursesApi = () => {
  return api.get(`${API_URL}/teacher/my-courses`);
};

export const getCourseByIdTeacherApi = (id: number) => {
  return api.get(`${API_URL}/teacher/course/${id}`);
};
