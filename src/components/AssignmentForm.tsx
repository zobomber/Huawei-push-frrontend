// src/components/AssignmentForm.tsx
import React, { useState, useEffect } from 'react';
import type {
  AssignmentCreateDto,
  AssignmentResponseDto,
} from '../types/assignments';

interface AssignmentFormProps {
  mode: 'create' | 'edit';
  initialValues?: AssignmentResponseDto | null;
  teacherId: number;                // пока пусть приходит извне
  onCancel: () => void;
  onSubmit: (data: AssignmentCreateDto) => Promise<void>;
}

const emptyForm: AssignmentCreateDto = {
  title: '',
  description: '',
  subject: '',
  dueDate: null,
  teacherId: 0,
  schoolClassId: null,
};

export const AssignmentForm: React.FC<AssignmentFormProps> = ({
  mode,
  initialValues,
  teacherId,
  onCancel,
  onSubmit,
}) => {
  const [form, setForm] = useState<AssignmentCreateDto>({
    ...emptyForm,
    teacherId,
  });

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (mode === 'edit' && initialValues) {
      setForm({
        title: initialValues.title,
        description: initialValues.description,
        subject: initialValues.subject,
        dueDate: initialValues.dueDate ?? null,
        teacherId: initialValues.teacherId,
        schoolClassId: initialValues.schoolClassId ?? null,
      });
    } else {
      setForm(prev => ({ ...emptyForm, teacherId }));
    }
  }, [mode, initialValues, teacherId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]:
        name === 'schoolClassId'
          ? value === '' ? null : Number(value)
          : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSubmit(form);
    } catch (err: any) {
      console.error(err);
      setError(err?.message ?? 'Не удалось сохранить задание');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="assignment-form">
      <h2 className="assignment-form__title">
        {mode === 'create' ? 'Новое задание' : 'Редактировать задание'}
      </h2>

      {error && <div className="assignment-form__error">{error}</div>}

      <form onSubmit={handleSubmit} className="assignment-form__body">
        <div className="assignment-form__field">
          <label>Название задания</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            placeholder="Например: Эссе по истории"
          />
        </div>

        <div className="assignment-form__field">
          <label>Описание</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            placeholder="Что нужно сделать, критерии оценки и т.д."
          />
        </div>

        <div className="assignment-form__field">
          <label>Предмет</label>
          <input
            type="text"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            required
            placeholder="Математика, История, Литература..."
          />
        </div>

        <div className="assignment-form__field">
          <label>Срок сдачи</label>
          <input
            type="datetime-local"
            name="dueDate"
            value={form.dueDate ? form.dueDate.slice(0, 16) : ''}
            onChange={handleChange}
          />
        </div>

        <div className="assignment-form__field">
          <label>Класс (Id)</label>
          <input
            type="number"
            name="schoolClassId"
            value={form.schoolClassId ?? ''}
            onChange={handleChange}
            placeholder="Например: 5 (если есть связь с классом)"
          />
        </div>

        <div className="assignment-form__actions">
          <button type="button" onClick={onCancel} className="btn btn-secondary">
            Отмена
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Сохранение...' : 'Сохранить'}
          </button>
        </div>
      </form>
    </div>
  );
};
