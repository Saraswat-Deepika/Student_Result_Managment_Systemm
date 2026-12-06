import React, { useState } from "react";

function getGradeBadgeClass(grade) {
  const normalized = String(grade || "").trim().toUpperCase();
  if (normalized === "A+" || normalized === "A") return "badge badge-success";
  if (normalized === "B+" || normalized === "B") return "badge badge-info";
  if (normalized === "C" || normalized === "D") return "badge badge-warning";
  if (normalized === "F") return "badge badge-danger";
  return "badge badge-neutral";
}

export default function StudentList({
  students,
  hasLoaded,
  isLoading,
  pendingRefresh,
  onLoadStudents,
  onAddStudent,
  onEditStudent,
  onDeleteStudent,
  onViewDetails,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("default");

  const uniqueGrades = Array.from(
    new Set(students.map((student) => String(student.grade).trim().toUpperCase()))
  ).sort();

  const filteredStudents = students
    .filter((student) => {
      const query = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !query ||
        student.name.toLowerCase().includes(query) ||
        String(student.section).toLowerCase().includes(query);

      const matchesGrade =
        gradeFilter === "ALL" ||
        String(student.grade).trim().toUpperCase() === gradeFilter;

      return matchesSearch && matchesGrade;
    })
    .slice()
    .sort((a, b) => {
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      if (sortBy === "marks-desc") return Number(b.marks) - Number(a.marks);
      if (sortBy === "marks-asc") return Number(a.marks) - Number(b.marks);
      return 0;
    });

  const totalCount = students.length;
  const averageMarks =
    totalCount > 0
      ? (
          students.reduce((sum, s) => sum + Number(s.marks || 0), 0) /
          totalCount
        ).toFixed(1)
      : "0.0";
  const highestMarks =
    totalCount > 0
      ? Math.max(...students.map((s) => Number(s.marks || 0)))
      : 0;

  return (
    <section className="card">
      <div className="toolbar">
        <div>
          <h2>Student Records</h2>
          <p className="subtitle">
            Fetch, manage, and inspect student results from JSON Server
          </p>
        </div>

        <div className="toolbar-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onLoadStudents}
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Load Students"}
          </button>
          <button
            type="button"
            className="btn btn-success"
            onClick={onAddStudent}
            disabled={isLoading}
          >
            + Add Student
          </button>
        </div>
      </div>

      {pendingRefresh && (
        <div className="notice notice-info" role="status">
          Changes were saved on the server. Click{" "}
          <strong>Load Students</strong> to refresh the table.
        </div>
      )}

      {totalCount > 0 && (
        <>
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-label">Loaded Students</span>
              <strong className="stat-value">{totalCount}</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Average Marks</span>
              <strong className="stat-value">{averageMarks}%</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Highest Marks</span>
              <strong className="stat-value">{highestMarks}</strong>
            </div>
          </div>

          <div className="filters-bar">
            <input
              type="text"
              className="input search-input"
              placeholder="Search by name or section..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search students by name or section"
            />

            <select
              className="input filter-select"
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              aria-label="Filter by grade"
            >
              <option value="ALL">All Grades</option>
              {uniqueGrades.map((grade) => (
                <option key={grade} value={grade}>
                  Grade {grade}
                </option>
              ))}
            </select>

            <select
              className="input filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort students"
            >
              <option value="default">Sort: Default</option>
              <option value="name-asc">Sort: Name (A-Z)</option>
              <option value="marks-desc">Sort: Marks (High-Low)</option>
              <option value="marks-asc">Sort: Marks (Low-High)</option>
            </select>
          </div>
        </>
      )}

      {!hasLoaded && totalCount === 0 ? (
        <div className="empty-state">
          <h3>No Students Loaded Yet</h3>
          <p>
            Click the <strong>Load Students</strong> button above to fetch
            student records from JSON Server, or click{" "}
            <strong>+ Add Student</strong> to add a new record.
          </p>
        </div>
      ) : totalCount === 0 ? (
        <div className="empty-state">
          <h3>Database Is Empty</h3>
          <p>
            No students were found in JSON Server. Click{" "}
            <strong>+ Add Student</strong> to create the first student record.
          </p>
        </div>
      ) : filteredStudents.length === 0 ? (
        <div className="empty-state">
          <h3>No Matching Records</h3>
          <p>Try clearing your search text or changing the grade filter.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Section</th>
                <th>Marks</th>
                <th>Grade</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>#{student.id}</td>
                  <td className="student-name">{student.name}</td>
                  <td>Section {student.section}</td>
                  <td>{student.marks} / 100</td>
                  <td>
                    <span className={getGradeBadgeClass(student.grade)}>
                      {student.grade}
                    </span>
                  </td>
                  <td className="actions-cell">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => onViewDetails(student)}
                      disabled={isLoading}
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-warning"
                      onClick={() => onEditStudent(student)}
                      disabled={isLoading}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => onDeleteStudent(student.id, student.name)}
                      disabled={isLoading}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
