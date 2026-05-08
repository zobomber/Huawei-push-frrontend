import axiosInstance from "./axiosInstance";

export interface AssignmentResponseDto {
  id: number;
  title: string;
  description: string;
  subject: string;
  createdAt: string;
  dueDate?: string | null;
  teacherId: number;
  teacherName: string;
  schoolClassId?: number | null;
  schoolClassName?: string | null;
  worksCount: number;
}

export interface AssignmentCreateDto {
  title: string;
  description: string;
  subject: string;
  dueDate?: string | null;
  teacherId: number;
  schoolClassId?: number | null;
}


export const getAssignments = async (): Promise<AssignmentResponseDto[]> => {
  const response = await axiosInstance.get("/assignments");

  if (Array.isArray(response.data?.items)) {
    return response.data.items as AssignmentResponseDto[];
  }

  if (Array.isArray(response.data)) {
    return response.data as AssignmentResponseDto[];
  }

  return [];
};

export const createAssignment = async (
  data: AssignmentCreateDto
): Promise<void> => {
  await axiosInstance.post("/assignments", data);
};

export const updateAssignment = async (
  id: number,
  data: AssignmentCreateDto
): Promise<void> => {
  await axiosInstance.put(`/assignments/${id}`, data);
};

export const deleteAssignment = async (id: number): Promise<void> => {
  await axiosInstance.delete(`/assignments/${id}`);
};



