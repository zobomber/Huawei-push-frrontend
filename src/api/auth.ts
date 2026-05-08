// src/api/auth.ts
import axiosInstance from "./axiosInstance";
import { jwtDecode } from "jwt-decode";

export interface LoginRequestDto {
  email: string;
  password: string;
}

export interface AuthResponseDto {
  token: string;
  expiresAt: string;
  email: string;
  role: string;
}

export const login = async (
  payload: LoginRequestDto
): Promise<AuthResponseDto> => {
  const response = await axiosInstance.post<AuthResponseDto>(
    "/auth/login",
    payload
  );
  return response.data;
};

export const getStudentIdFromToken = (): number | null => {
  const token = localStorage.getItem("authToken");
  if (!token) return null;

  const decoded: any = jwtDecode(token);

  return decoded.studentId ? Number(decoded.studentId) : null;
};

export const getTeacherIdFromToken = (): number | null => {
  const token = localStorage.getItem("authToken");
  if (!token) return null;

  const decoded: any = jwtDecode(token);
  console.log(decoded);


  return decoded.teacherId ? Number(decoded.teacherId) : null;
} 
