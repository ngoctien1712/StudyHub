import api from "./axiosInstance";

const API_URL = "/api/classmember";
const COURSE_URL = "/api/course/student/all-courses";

export const ClassMemberAPI = {
  getMyClassMembers: () => {
    console.log("[API] GET", API_URL);
    return api.get(API_URL);
  },

  getByStatus: (status: string) => {
    console.log("[API] GET", `${API_URL}/filter?status=${status}`);
    return api.get(`${API_URL}/filter?status=${status}`);
  },

  addCourse: (course_id: number) => {
    console.log("[API] POST", API_URL, { course_id });
    return api.post(API_URL, { course_id });
  },

  removeCourse: (course_id: number) => {
    console.log("[API] DELETE", API_URL, { data: { course_id } });
    return api.delete(API_URL, { data: { course_id } });
  },

  saveRegisterCourses: () => {
    console.log("[API] POST", `${API_URL}/save`);
    return api.post(`${API_URL}/save`);
  },

  payTuition: () => {
    console.log("[API] POST", `${API_URL}/pay`);
    return api.post(`${API_URL}/pay`);
  },

  getAllClassMembers: () => {
    console.log("[API] GET", `${API_URL}/admin/all`);
    return api.get(`${API_URL}/admin/all`);
  },

  getAvailableCourses: () => {
    console.log("[API] GET", COURSE_URL);
    return api.get(COURSE_URL);
  },

  getPaidList: () => {
    console.log("[API] GET", `${API_URL}/paid`);
    return api.get(`${API_URL}/paid`);
  },

  getStudentsByCourse: (courseId: number) => {
    console.log("[API] GET", `${API_URL}/teacher/${courseId}/students`);
    return api.get(`${API_URL}/teacher/${courseId}/students`);
  },
  getByStatusStrict: (status: string) => {
    console.log("[API] GET", `${API_URL}/filter-strict?status=${status}`);
    return api.get(`${API_URL}/filter-strict?status=${status}`);
  },
};
