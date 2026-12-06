import React from "react";

export default function StudentDetails({ student, onBack, onEdit }) {
  if (!student) {
    return (
      <section className="card">
        <div className="empty-state">
          <h3>No Student Selected</h3>
          <p>Select a student from the list to view detailed results.</p>
          <button type="button" className="btn btn-primary" onClick={onBack}>
            Back to List
          </button>
        </div>
      </section>
    );
  }

  const numericMarks = Number(student.marks || 0);
  const clampedMarks = Math.max(0, Math.min(100, numericMarks));
  const isPassed = numericMarks >= 35 && String(student.grade).toUpperCase() !== "F";

  return (
    <section className="card details-card">
      <div className="card-header">
        <div>
          <h2>Student Result Details</h2>
          <p className="subtitle">Read-only report card for student #{student.id}</p>
        </div>
        <div className="toolbar-actions">
          <button type="button" className="btn btn-outline" onClick={onBack}>
            Back to List
          </button>
          <button
            type="button"
            className="btn btn-warning"
            onClick={() => onEdit(student)}
          >
            Edit Student
          </button>
        </div>
      </div>

      <div className="details-grid">
        <div className="detail-item">
          <span className="detail-label">Student ID</span>
          <strong className="detail-value">#{student.id}</strong>
        </div>

        <div className="detail-item">
          <span className="detail-label">Name</span>
          <strong className="detail-value">{student.name}</strong>
        </div>

        <div className="detail-item">
          <span className="detail-label">Section</span>
          <strong className="detail-value">Section {student.section}</strong>
        </div>

        <div className="detail-item">
          <span className="detail-label">Marks</span>
          <strong className="detail-value">{student.marks} / 100</strong>
        </div>

        <div className="detail-item">
          <span className="detail-label">Grade</span>
          <strong className="detail-value">{student.grade}</strong>
        </div>

        <div className="detail-item">
          <span className="detail-label">Result Status</span>
          <strong
            className={`detail-status ${
              isPassed ? "status-pass" : "status-fail"
            }`}
          >
            {isPassed ? "Pass" : "Needs Improvement"}
          </strong>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-header">
          <span>Score Percentage</span>
          <span>{clampedMarks}%</span>
        </div>
        <div className="progress-track">
          <div
            className={`progress-fill ${isPassed ? "fill-pass" : "fill-fail"}`}
            style={{ width: `${clampedMarks}%` }}
          />
        </div>
      </div>
    </section>
  );
}
