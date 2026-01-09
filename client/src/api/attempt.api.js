import api from "./axios";

export const submitAttempt = (data) =>
  api.post("/attempts", data);

export const getMyAttempts = () =>
  api.get("/attempts/my");
