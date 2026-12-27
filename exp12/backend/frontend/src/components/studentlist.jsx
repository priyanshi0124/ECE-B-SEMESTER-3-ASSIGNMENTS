@@ -0,0 +1,57 @@
function StudentList({ students, onEdit, onDelete, busyId }) {
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found. Add a student using the form above.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="student-table">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Age</th>
            <th>Branch</th>
            <th className="actions-col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td className="roll-no">{student.rollNo}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>
                <span className="branch-badge">{student.branch}</span>
              </td>
              <td className="actions-cell">
                <button
                  type="button"
                  className="btn btn-edit"
                  onClick={() => onEdit(student)}
                  disabled={busyId === student._id}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => onDelete(student._id)}
                  disabled={busyId === student._id}
                >
                  {busyId === student._id ? "Deleting..." : "Delete"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
