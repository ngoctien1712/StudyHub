import api from "./axiosInstance";

const API_URL = "/api/courseschedules";

export const getAllCourseSchedulesAdminApi = () => {
  return api.get(`${API_URL}`);
};

export const getCourseScheduleByIdAdminApi = (id: number) => {
  return api.get(`${API_URL}/${id}`);
};

export const updateCourseScheduleApi = (id: number, data: any) => {
  return api.put(`${API_URL}/${id}`, data);
};

export const deleteCourseScheduleApi = (id: number) => {
  return api.delete(`${API_URL}/${id}`);
};

export const getCourseSchedulesByTeacherApi = () => {
  return api.get(`${API_URL}/teacher/my-schedules`);
};

export const getSchedulesByStudentApi = (courseId?: number) => {
  if (courseId) {
    return api.get(`/api/courseschedules/courseschedules/student?course_id=${courseId}`);
  }
  return api.get(`/api/courseschedules/courseschedules/student`);
};

export const getCourseSchedulesByStudentOneCourseApi = (studentId: number, courseId: number) => {
  return api.get(`${API_URL}/student/${studentId}/course/${courseId}`);
};
