import React, { useEffect, useState } from 'react';
import {
  getAssignments,
  createAssignment,
  updateAssignment,
  deleteAssignment,
} from '../api/assignments';
import type {
  AssignmentResponseDto,
  AssignmentCreateDto,
} from '../types/assignments';
import { AssignmentForm } from '../components/AssignmentForm';

export const AssignmentsPage: React.FC = () => {
  const [assignments, setAssignments] = useState<AssignmentResponseDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [selectedAssignment, setSelectedAssignment] =
    useState<AssignmentResponseDto | null>(null);

  // TODO: получить реального teacherId из авторизации
  const currentTeacherId = 1;

  const loadAssignments = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAssignments();
      setAssignments(data);
    } catch (err: any) {
      console.error(err);
      setError('Не удалось загрузить список заданий');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAssignments();
  }, []);

  const handleCreateClick = () => {
    setFormMode('create');
    setSelectedAssignment(null);
    setIsFormOpen(true);
  };

  const handleEditClick = (assignment: AssignmentResponseDto) => {
    setFormMode('edit');
    setSelectedAssignment(assignment);
    setIsFormOpen(true);
  };

  const handleDeleteClick = async (assignment: AssignmentResponseDto) => {
    if (!window.confirm(`Удалить задание "${assignment.title}"?`)) return;
    try {
      await deleteAssignment(assignment.id);
      await loadAssignments();
    } catch (err) {
      console.error(err);
      alert('Не удалось удалить задание');
    }
  };

  const handleFormSubmit = async (data: AssignmentCreateDto) => {
    if (formMode === 'create') {
      await createAssignment(data);
    } else if (formMode === 'edit' && selectedAssignment) {
      await updateAssignment(selectedAssignment.id, data);
    }
    setIsFormOpen(false);
    await loadAssignments();
  };

  return (
    <div className="assignments-page">
      <div className="assignments-page__header">
        <h1>Задания</h1>
        <button className="btn btn-primary" onClick={handleCreateClick}>
          + Новое задание
        </button>
      </div>

      {error && <div className="assignments-page__error">{error}</div>}
      {loading ? (
        <div className="assignments-page__loading">Загрузка...</div>
      ) : assignments.length === 0 ? (
        <div className="assignments-page__empty">
          Пока нет заданий. Создайте первое!
        </div>
      ) : (
        <div className="assignments-page__table-wrapper">
          <table className="assignments-table">
            <thead>
              <tr>
                <th>Название</th>
                <th>Предмет</th>
                <th>Класс</th>
                <th>Учитель</th>
                <th>Создано</th>
                <th>Срок сдачи</th>
                <th>Работ</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {assignments.map(a => (
                <tr key={a.id}>
                  <td>{a.title}</td>
                  <td>{a.subject}</td>
                  <td>{a.schoolClassName ?? '-'}</td>
                  <td>{a.teacherName}</td>
                  <td>{new Date(a.createdAt).toLocaleString()}</td>
                  <td>
                    {a.dueDate
                      ? new Date(a.dueDate).toLocaleString()
                      : '—'}
                  </td>
                  <td>{a.worksCount}</td>
                  <td className="assignments-table__actions">
                    <button
                      className="btn btn-small"
                      onClick={() => handleEditClick(a)}
                    >
                      Редактировать
                    </button>
                    <button
                      className="btn btn-small btn-danger"
                      onClick={() => handleDeleteClick(a)}
                    >
                      Удалить
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {isFormOpen && (
        <div className="assignments-page__modal-backdrop">
          <div className="assignments-page__modal">
            <AssignmentForm
              mode={formMode}
              initialValues={selectedAssignment}
              teacherId={currentTeacherId}
              onCancel={() => setIsFormOpen(false)}
              onSubmit={handleFormSubmit}
            />
          </div>
        </div>
      )}
    </div>
  );
};
