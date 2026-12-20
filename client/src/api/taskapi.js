import axios from "axios";

const taskApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

export const createTask = async (task) => {
  const response = await taskApi.post("/", task);
  return response.data;
};

export const getTasks = async () => {
  const response = await taskApi.get("/");
  return response.data;
};

export const updateTask = async (id, task) => {
  const response = await taskApi.put(`/${id}`, task);
  return response.data;
};
export const deleteTask = async (id) => {
  const response = await taskApi.delete(`/${id}`);
  return response.data;
};
