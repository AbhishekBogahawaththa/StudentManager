function StudentList({ students, onDelete }) {
  if (students.length === 0) {
    return <p style={{ color: "#666" }}>No students yet. Add one above!</p>;
  }

  return (
    <div>
      <h2>Students ({students.length})</h2>
      {students.map((student) => (
        <div key={student._id} style={cardStyle}>
          <div>
            {/* ============================================ */}
            {/* EDIT HERE — add/remove fields to display!    */}
            {/* ============================================ */}
            <h3 style={{ margin: "0 0 6px", color: "#1f2937" }}>{student.name}</h3>
            <p style={{ margin: "0 0 4px", color: "#6b7280", fontSize: "14px" }}>📧 {student.email}</p>
            <p style={{ margin: "0 0 4px", fontSize: "14px" }}>📚 {student.course}</p>
            <p style={{ margin: "0 0 6px", fontSize: "14px" }}>🎂 Age: {student.age}</p>

            {/* ADD NEW FIELD DISPLAYS HERE — examples: */}
            {/* <p style={{ margin: "0 0 4px", fontSize: "14px" }}>📞 {student.phone}</p> */}
            {/* <p style={{ margin: "0 0 4px", fontSize: "14px" }}>🏆 Grade: {student.grade}</p> */}
            {/* <p style={{ margin: "0 0 4px", fontSize: "14px" }}>📊 Score: {student.score}</p> */}

            {/* ============================================ */}

            <span style={{
              padding: "2px 10px", borderRadius: "12px", fontSize: "12px",
              background: student.isActive ? "#dcfce7" : "#fee2e2",
              color: student.isActive ? "#166534" : "#991b1b",
            }}>
              {student.isActive ? "Active" : "Inactive"}
            </span>
          </div>
          <button onClick={() => onDelete(student._id)} style={deleteBtnStyle}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

const cardStyle = {
  display: "flex", justifyContent: "space-between", alignItems: "center",
  padding: "16px 18px", border: "1px solid #e5e7eb",
  borderRadius: "10px", marginBottom: "12px", background: "#fff",
  boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
};

const deleteBtnStyle = {
  padding: "8px 16px", background: "#ef4444",
  color: "white", border: "none", borderRadius: "6px",
  cursor: "pointer", fontSize: "13px", flexShrink: 0,
};

export default StudentList;
