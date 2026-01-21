export interface ApiResponse<T> {
  status: boolean; 
  message: string;
  data: T;
  errors?: unknown;
}

export interface ApiError {
  status: false;
  message: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface LoginResponse {
  access_token: string; 
  token_type: string;
  expires_in: number;
  user: {
    id: number;
    name: string;
    email: string;
  };
}