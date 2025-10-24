export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

export interface UsersResponse {
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: User[];
}

export interface UserResponse {
  data: User;
}

export interface UpdateUserRequest {
  first_name: string;
  last_name: string;
  email: string;
}

export interface UpdateUserResponse {
  first_name: string;
  last_name: string;
  email: string;
  updatedAt: string;
}
