import api from "./axios";

export const getAllQuizzes = () =>
  api.get("/quizzes");

export const getQuizById = (id) =>
  api.get(`/quizzes/${id}`);

export const createQuiz = (data) =>
  api.post("/quizzes", data);
