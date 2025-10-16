import React, { useState, useEffect } from "react";

const ResponsiveStudentInfo = ({ student }) => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth > 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: isDesktop ? "row" : "column",
        gap: "10px",
        padding: "10px",
        maxWidth: "600px",
        margin: "20px auto",
      }}
    >
      <div>Name: {student.name}</div>
      <div>Email: {student.email}</div>
      <div>Course: {student.course}</div>
      <div>Status: {student.status}</div>
    </div>
  );
};

export default ResponsiveStudentInfo;
