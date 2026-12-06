import React, { useState } from "react";

function suggestGradeFromMarks(marksValue) {
  const num = Number(marksValue);
  if (Number.isNaN(num) || marksValue === "") return "";
  if (num >= 90) return "A+";
  if (num >= 80) return "A";
  if (num >= 70) return "B+";
  if (num >= 60) return "B";
  if (num >= 50) return "C";
  if (num >= 35) return "D";
  return "F";
}

export default function StudentForm({
  mode,
  initialStudent,
  isSubmitting,
  onSave,
  onCancel,
}) {
  const isEdit = mode === "edit" && Boolean(initialStudent);

  const [name, setName] = useState(isEdit ? initialStudent.name : "");
  const [section, setSection] = useState(isEdit ? initialStudent.section : "");
  const [marks, setMarks] = useState(
    isEdit ? String(initialStudent.marks) : ""
  );
  const [grade, setGrade] = useState(isEdit ? initialStudent.grade : "");
  const [errors, setErrors] = useState({});

  function validateForm() {
    const nextErrors = {};
    const trimmedName = name.trim();
    const trimmedSection = section.trim();
    const trimmedGrade = grade.trim();
    const numericMarks = Number(marks);

    if (!trimmedName) {
      nextErrors.name = "Student name is required.";
    } else if (trimmedName.length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    }

    if (!trimmedSection) {
      nextErrors.section = "Section is required.";
    }

    if (marks === "" || marks === null) {
      nextErrors.marks = "Marks are required.";
    } else if (
      Number.isNaN(numericMarks) ||
      numericMarks < 0 ||
      numericMarks > 100
    ) {
      nextErrors.marks = "Marks must be a number between 0 and 100.";
    }

    if (!trimmedGrade) {
      nextErrors.grade = "Grade is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleAutoGrade() {
    const suggested = suggestGradeFromMarks(marks);
    if (!suggested) {
      setErrors((prev) => ({
        ...prev,
        marks: "Enter valid marks (0-100) before calculating grade.",
      }));
      return;
    }
    setGrade(suggested);
    setErrors((prev) => ({ ...prev, grade: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    await onSave({
      name: name.trim(),
      section: section.trim().toUpperCase(),
      marks: Number(marks),
      grade: grade.trim().toUpperCase(),
    });
  }

  return (
    <section className="card form-card">
      <div className="card-header">
        <div>
          <h2>{isEdit ? "Edit Student" : "Add New Student"}</h2>
          <p className="subtitle">
            {isEdit
              ? `Update details for ${initialStudent.name}`
              : "Enter student information and submit to save in JSON Server"}
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Back to List
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="student-form">
        <div className="form-group">
          <label htmlFor="student-name">Name</label>
          <input
            id="student-name"
            type="text"
            className={`input ${errors.name ? "input-error" : ""}`}
            placeholder="e.g., Aarav Sharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isSubmitting}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="student-section">Section</label>
          <input
            id="student-section"
            type="text"
            className={`input ${errors.section ? "input-error" : ""}`}
            placeholder="e.g., A, B, or C"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            disabled={isSubmitting}
          />
          {errors.section && (
            <span className="error-text">{errors.section}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="student-marks">Marks (0 - 100)</label>
          <input
            id="student-marks"
            type="number"
            min="0"
            max="100"
            className={`input ${errors.marks ? "input-error" : ""}`}
            placeholder="e.g., 88"
            value={marks}
            onChange={(e) => setMarks(e.target.value)}
            disabled={isSubmitting}
          />
          {errors.marks && <span className="error-text">{errors.marks}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="student-grade">Grade</label>
          <div className="grade-input-row">
            <input
              id="student-grade"
              type="text"
              list="grade-options"
              className={`input ${errors.grade ? "input-error" : ""}`}
              placeholder="e.g., A+, A, B+, B, C, D, F"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              disabled={isSubmitting}
            />
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleAutoGrade}
              disabled={isSubmitting}
            >
              Auto Grade
            </button>
          </div>
          <datalist id="grade-options">
            <option value="A+" />
            <option value="A" />
            <option value="B+" />
            <option value="B" />
            <option value="C" />
            <option value="D" />
            <option value="F" />
          </datalist>
          {errors.grade && <span className="error-text">{errors.grade}</span>}
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : isEdit
              ? "Save Changes"
              : "Add Student"}
          </button>
        </div>
      </form>
    </section>
  );
}
