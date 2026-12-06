# Student Result Management System

A React application to **Add, View, Edit, and Delete** student records (`Name`, `Section`, `Marks`, `Grade`) using React components, `useState` (no `useEffect`), the Fetch API, and JSON Server.

## Project Structure

```text
student-result-app/
├── db.json
├── public/
│   ├── index.html
│   └── styles.css
├── src/
│   ├── components/
│   │   ├── StudentList.jsx
│   │   ├── StudentForm.jsx
│   │   └── StudentDetails.jsx
│   ├── services/
│   │   └── studentService.js
│   ├── App.jsx
│   └── index.js
└── package.json
```

## How to Run

```bash
cd student-result-app
npm install
npm run dev
```

- **Frontend (React):** `http://localhost:3000`
- **Backend (JSON Server):** `http://localhost:3001/students`
