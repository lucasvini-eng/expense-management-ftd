export type BusinessType = 'MEI' | 'SMALL_BUSINESS' | 'OTHER';

export interface Company {
  id: string;
  name: string;
  businessType: BusinessType;
  document: string | null;
  role: 'OWNER' | 'ADMIN' | 'MEMBER';
}

export interface User {
  id: string;
  name: string;
  email: string;
  active: boolean;
  companies: Company[];
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: User;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: { field: string; message: string }[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  name: string;
  companyName: string;
  businessType: BusinessType;
}
