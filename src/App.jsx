import React from "react";
import ResponsiveStudentInfo from "./ResponsiveStudentInfo";

function App() {
  const student = {
    name: "Jane Smith",
    email: "jane.smith@example.com",
    course: "Web Development",
    status: "Active",
  };

  return (
    <div>
      <h1>Student Info</h1>
      <ResponsiveStudentInfo student={student} />
    </div>
  );
}

export default App;
