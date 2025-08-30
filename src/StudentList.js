import React from "react";
import StudentCard from "./StudentCard";

// Parent Component
const StudentList = () => {
  const students = [
    {
      name: "Alice",
      age: 22,
      course: "Computer Science",
      isGraduated: true,
      skills: ["React", "Node.js", "SQL"],
      photo: "https://via.placeholder.com/150"
    },
    {
      name: "Bob",
      age: 20,
      course: "Electronics",
      isGraduated: false,
      skills: ["C", "Python"],
      photo: "https://via.placeholder.com/150"
    },
    {
      name: "Charlie",
      age: 23,
      course: "Mechanical",
      isGraduated: true,
      skills: ["CAD", "MATLAB"],
      photo: "https://via.placeholder.com/150"
    }
  ];

  return (
    <div className="student-list">
      {students.map((student, index) => (
        <StudentCard key={index} {...student} />
      ))}
    </div>
  );
};

export default StudentList;
