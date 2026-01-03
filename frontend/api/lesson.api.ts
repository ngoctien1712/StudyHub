import api from "./axiosInstance";

const BASE_URL = "/api/lesson";

export const getAllLessons = (courseId: number) =>
  api.get(`${BASE_URL}?course_id=${courseId}`);

export const getLessonsByStudent = () =>
  api.get(`${BASE_URL}/student`);

export const getLessonById = (lessonId: number) =>
  api.get(`${BASE_URL}/${lessonId}`);

export const createLesson = (data: FormData) =>
  api.post(BASE_URL, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateLesson = (lessonId: number, data: FormData) =>
  api.put(`${BASE_URL}/${lessonId}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const deleteLesson = (lessonId: number) =>
  api.delete(`${BASE_URL}/${lessonId}`);
