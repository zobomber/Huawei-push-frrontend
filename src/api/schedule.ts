import axiosInstance from "./axiosInstance";

export interface ScheduleResponseDto {
  id: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  subject: string;
  teacherFullName?: string;
  location?: string;
  notes?: string;
}

export interface TeacherScheduleDto {
  id: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  subject: string;
  location?: string;
}

export const getStudentSchedule = async (
  studentId: number
): Promise<ScheduleResponseDto[]> => {

  const response = await axiosInstance.get(
    `/Schedule/student/${studentId}`
  );

  if (Array.isArray(response.data?.items)) {
    return response.data.items;
  }

  if (Array.isArray(response.data)) {
    return response.data;
  }

  return [];
};

export const getTeacherSchedule = async (
  teacherId: number
): Promise<TeacherScheduleDto[]> => {

  const response = await axiosInstance.get(
    `/schedule/teacher/${teacherId}`
  );

  if (Array.isArray(response.data?.items)) {
    return response.data.items;
  }

  if (Array.isArray(response.data)) {
    return response.data;
  }

  return [];
};
