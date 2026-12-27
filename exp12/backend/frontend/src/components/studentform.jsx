@@ -0,0 +1,128 @@
import { useEffect, useState } from "react";

const emptyForm = {
  rollNo: "",
  name: "",
  age: "",
  branch: "",
};

function StudentForm({ onSubmit, editingStudent, onCancelEdit, submitting }) {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (editingStudent) {
      setFormData({
        rollNo: editingStudent.rollNo,
        name: editingStudent.name,
        age: String(editingStudent.age),
        branch: editingStudent.branch,
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editingStudent]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const payload = {
      rollNo: formData.rollNo.trim(),
      name: formData.name.trim(),
      age: Number(formData.age),
      branch: formData.branch.trim(),
    };

    const success = await onSubmit(payload);
    if (success && !editingStudent) {
      setFormData(emptyForm);
    }
  }

  return (
    <form className="student-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="rollNo">Roll No</label>
          <input
            id="rollNo"
            name="rollNo"
            type="text"
            placeholder="e.g. ECE301"
            value={formData.rollNo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="e.g. Aditi Sharma"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input
            id="age"
            name="age"
            type="number"
            min="1"
            placeholder="e.g. 20"
            value={formData.age}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="branch">Branch</label>
          <input
            id="branch"
            name="branch"
            type="text"
            placeholder="e.g. ECE"
            value={formData.branch}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting
            ? "Saving..."
            : editingStudent
              ? "Update Student"
              : "Add Student"}
        </button>

        {editingStudent && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancelEdit}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;
