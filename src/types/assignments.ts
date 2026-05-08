export interface AssignmentCreateDto {
    title: string;
    description: string;
    subject: string;
    dueDate?: string | null;       // ISO string (например "2025-12-05T15:00:00Z")
    teacherId: number;
    schoolClassId?: number | null;
  }
  
  export interface AssignmentUpdateDto {
    title?: string;
    description?: string;
    subject?: string;
    dueDate?: string | null;
    schoolClassId?: number | null;
  }
  
  export interface AssignmentResponseDto {
    id: number;
    title: string;
    description: string;
    subject: string;
    createdAt: string;            // ISO string
    dueDate?: string | null;
    teacherId: number;
    teacherName: string;
    schoolClassId?: number | null;
    schoolClassName?: string | null;
    worksCount: number;
  }
  
  export interface AssignmentListResponse {
    items: AssignmentResponseDto[];
    // если у тебя есть пагинация на бэке – можно добавить поля:
    // totalCount: number;
    // page: number;
    // size: number;
  }