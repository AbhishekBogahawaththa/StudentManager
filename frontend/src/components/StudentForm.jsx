import { useState } from "react";

function StudentForm({ onSubmit }) {
  // ============================================
  // EDIT HERE — add/remove fields to match your model!
  // ============================================
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    course: "",
    age: "",
    isActive: true,
    // ADD NEW FIELDS HERE — example:
    // phone: "",
    // grade: "",
    // score: "",
  });
  // ============================================

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.course) {
      return alert("Name, email and course are required!");
    }
    onSubmit(formData);
    // ============================================
    // EDIT HERE — reset all fields after submit
    // ============================================
    setFormData({ name: "", email: "", course: "", age: "", isActive: true });
    // ============================================
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>Add Student</h2>

      {/* ============================================ */}
      {/* EDIT HERE — add/remove input fields!         */}
      {/* ============================================ */}

      <input
        type="text" name="name" placeholder="Full Name"
        value={formData.name} onChange={handleChange} style={inputStyle}
      />
      <input
        type="email" name="email" placeholder="Email"
        value={formData.email} onChange={handleChange} style={inputStyle}
      />
      <input
        type="text" name="course" placeholder="Course (e.g. Computer Science)"
        value={formData.course} onChange={handleChange} style={inputStyle}
      />
      <input
        type="number" name="age" placeholder="Age"
        value={formData.age} onChange={handleChange} style={inputStyle}
      />

      {/* ADD NEW INPUT FIELDS HERE — examples: */}
      {/* <input type="text" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} style={inputStyle} /> */}
      {/* <input type="number" name="score" placeholder="Score" value={formData.score} onChange={handleChange} style={inputStyle} /> */}
      {/* <select name="grade" value={formData.grade} onChange={handleChange} style={inputStyle}>
            <option value="">Select Grade</option>
            <option value="A">A</option>
            <option value="B">B</option>
          </select> */}

      {/* ============================================ */}

      <label style={{ display: "flex", alignItems: "center", gap: "8px", margin: "10px 0" }}>
        <input
          type="checkbox" name="isActive"
          checked={formData.isActive} onChange={handleChange}
        />
        Active Student
      </label>

      <button type="submit" style={btnStyle}>Add Student</button>
    </form>
  );
}

const formStyle = {
  background: "#f9fafb",
  padding: "20px",
  borderRadius: "10px",
  marginBottom: "30px",
  border: "1px solid #e5e7eb",
};

const inputStyle = {
  display: "block", width: "100%", padding: "10px",
  fontSize: "14px", border: "1px solid #ccc",
  borderRadius: "6px", boxSizing: "border-box", marginBottom: "10px",
};

const btnStyle = {
  padding: "10px 24px", background: "#4f46e5",
  color: "white", border: "none", borderRadius: "6px",
  cursor: "pointer", fontSize: "14px",
};

export default StudentForm;
