import axios from "axios";
import type {
  UsersResponse,
  UserResponse,
  UpdateUserRequest,
  UpdateUserResponse,
} from "~/types/user";

const API_BASE_URL = "https://reqres.in/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "x-api-key": import.meta.env.VITE_API_KEY,
  },
});

export const userApi = {
  // Получение списка пользователей с пагинацией
  getUsers: async (page: number = 1): Promise<UsersResponse> => {
    const response = await api.get(`/users?page=${page}`);
    return response.data;
  },

  // Получение пользователя по ID
  getUserById: async (id: number): Promise<UserResponse> => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  // Обновление пользователя
  updateUser: async (
    id: number,
    userData: UpdateUserRequest
  ): Promise<UpdateUserResponse> => {
    const response = await api.put(`/users/${id}`, userData);
    return response.data;
  },
};

export default api;
