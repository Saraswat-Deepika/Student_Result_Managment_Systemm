const API_URL = "http://localhost:3001/students";

/**
 * Fetch all students from JSON Server.
 */
export async function getStudents() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Failed to load students (HTTP ${response.status})`);
  }
  return response.json();
}

/**
 * Create a new student record in JSON Server.
 */
export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  if (!response.ok) {
    throw new Error(`Failed to add student (HTTP ${response.status})`);
  }
  return response.json();
}

/**
 * Update an existing student record in JSON Server.
 */
export async function updateStudent(id, student) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(student),
  });

  if (!response.ok) {
    throw new Error(`Failed to update student (HTTP ${response.status})`);
  }
  return response.json();
}

/**
 * Delete a student record from JSON Server.
 */
export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(`Failed to delete student (HTTP ${response.status})`);
  }
  return true;
}
