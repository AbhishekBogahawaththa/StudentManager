import { useState, useEffect } from "react";
import axios from "axios";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

// ============================================
// EDIT HERE — change this URL after deployment!
// ============================================
const API = "http://localhost:5000/api/students";
// After Railway deployment, change to:
// const API = "https://your-app.up.railway.app/api/students";
// ============================================

function App() {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async (formData) => {
    await axios.post(API, formData);
    fetchStudents();
  };

  const deleteStudent = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchStudents();
  };

  return (
    <div style={{ maxWidth: "750px", margin: "40px auto", padding: "0 20px", fontFamily: "sans-serif" }}>
      {/* EDIT HERE — change the title if needed */}
      <h1 style={{ color: "#4f46e5" }}>Student Manager</h1>
      <StudentForm onSubmit={addStudent} />
      <StudentList students={students} onDelete={deleteStudent} />
    </div>
  );
}

export default App;
