import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

export default function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list"); // "list" | "add" | "edit" | "details"
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [pendingRefresh, setPendingRefresh] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleLoadStudents() {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const data = await getStudents();
      setStudents(data);
      setHasLoaded(true);
      setPendingRefresh(false);
    } catch (error) {
      setErrorMessage(
        error.message ||
          "Could not connect to JSON Server. Make sure it is running on port 3001."
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleOpenAdd() {
    setSelectedStudent(null);
    setErrorMessage("");
    setMode("add");
  }

  function handleOpenEdit(student) {
    setSelectedStudent(student);
    setErrorMessage("");
    setMode("edit");
  }

  function handleViewDetails(student) {
    setSelectedStudent(student);
    setErrorMessage("");
    setMode("details");
  }

  function handleBackToList() {
    setSelectedStudent(null);
    setErrorMessage("");
    setMode("list");
  }

  async function handleSaveStudent(studentData) {
    setIsLoading(true);
    setErrorMessage("");
    try {
      if (mode === "edit" && selectedStudent) {
        await updateStudent(selectedStudent.id, studentData);
        window.alert(
          "Student updated successfully! Click 'Load Students' to view the updated list."
        );
      } else {
        await addStudent(studentData);
        window.alert(
          "Student added successfully! Click 'Load Students' to view the updated list."
        );
      }
      setPendingRefresh(true);
      setSelectedStudent(null);
      setMode("list");
    } catch (error) {
      setErrorMessage(error.message || "Failed to save student record.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteStudent(id, name) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${name}"?`
    );
    if (!confirmed) return;

    setIsLoading(true);
    setErrorMessage("");
    try {
      await deleteStudent(id);
      window.alert(
        "Student deleted successfully! Click 'Load Students' to view the updated list."
      );
      setPendingRefresh(true);
    } catch (error) {
      setErrorMessage(error.message || "Failed to delete student record.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div>
            <span className="header-tag">React + useState + JSON Server</span>
            <h1>Student Result Management System</h1>
          </div>
          <div className="mode-pill">
            View:{" "}
            <strong>
              {mode === "list"
                ? "Student List"
                : mode === "add"
                ? "Add Student"
                : mode === "edit"
                ? "Edit Student"
                : "Student Details"}
            </strong>
          </div>
        </div>
      </header>

      <main className="main-content">
        {errorMessage && (
          <div className="notice notice-error" role="alert">
            <span>{errorMessage}</span>
            <button
              type="button"
              className="notice-close"
              onClick={() => setErrorMessage("")}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {mode === "list" && (
          <StudentList
            students={students}
            hasLoaded={hasLoaded}
            isLoading={isLoading}
            pendingRefresh={pendingRefresh}
            onLoadStudents={handleLoadStudents}
            onAddStudent={handleOpenAdd}
            onEditStudent={handleOpenEdit}
            onDeleteStudent={handleDeleteStudent}
            onViewDetails={handleViewDetails}
          />
        )}

        {(mode === "add" || mode === "edit") && (
          <StudentForm
            key={selectedStudent ? `edit-${selectedStudent.id}` : "add-new"}
            mode={mode}
            initialStudent={selectedStudent}
            isSubmitting={isLoading}
            onSave={handleSaveStudent}
            onCancel={handleBackToList}
          />
        )}

        {mode === "details" && (
          <StudentDetails
            student={selectedStudent}
            onBack={handleBackToList}
            onEdit={handleOpenEdit}
          />
        )}
      </main>
    </div>
  );
}
