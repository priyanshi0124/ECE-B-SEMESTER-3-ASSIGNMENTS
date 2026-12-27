@@ -0,0 +1,143 @@
import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm.jsx";
import StudentList from "./components/StudentList.jsx";
import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService.js";

function App() {
  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      setError("");
      const data = await getStudents();
      setStudents(data);
    } catch (err) {
      setError(err.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  async function handleFormSubmit(studentData) {
    setSubmitting(true);
    setMessage("");
    setError("");

    try {
      if (editingStudent) {
        await updateStudent(editingStudent._id, studentData);
        setMessage("Student updated");
        setEditingStudent(null);
      } else {
        await addStudent(studentData);
        setMessage("Student added");
      }
      await loadStudents();
      return true;
    } catch (err) {
      setError(err.message || "Failed to save student");
      return false;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    setBusyId(id);
    setMessage("");
    setError("");

    try {
      await deleteStudent(id);
      if (editingStudent && editingStudent._id === id) {
        setEditingStudent(null);
      }
      setMessage("Student deleted");
      await loadStudents();
    } catch (err) {
      setError(err.message || "Failed to delete student");
    } finally {
      setBusyId(null);
    }
  }

  function handleEdit(student) {
    setEditingStudent(student);
    setMessage("");
    setError("");
  }

  function handleCancelEdit() {
    setEditingStudent(null);
  }

  return (
    <div className="page">
      <header className="header">
        <h1>Student Management System</h1>
        <p>FSD Workshop-I &bull; Experiment 12 (MERN Stack)</p>
      </header>

      <main className="container">
        {message && (
          <div className="alert alert-success" role="status">
            {message}
          </div>
        )}

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <section className="card">
          <h2 className="card-title">
            {editingStudent ? `Edit Student (${editingStudent.rollNo})` : "Add New Student"}
          </h2>
          <StudentForm
            onSubmit={handleFormSubmit}
            editingStudent={editingStudent}
            onCancelEdit={handleCancelEdit}
            submitting={submitting}
          />
        </section>

        <section className="card">
          <div className="card-header">
            <h2 className="card-title">Students</h2>
            <span className="count-pill">{students.length} total</span>
          </div>

          {loading ? (
            <p className="loading-text">Loading students...</p>
          ) : (
            <StudentList
              students={students}
              onEdit={handleEdit}
              onDelete={handleDelete}
              busyId={busyId}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
