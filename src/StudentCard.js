import React from "react";
import "./App.css"; // for styling

// StudentCard Component
const StudentCard = ({ name, age, course, isGraduated, skills, photo }) => {
  return (
    <div className="card">
      <img src={photo} alt={name} className="student-img" />
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Course: {course}</p>

      {/* Conditional Rendering */}
      <p>
        Status: {isGraduated ? "🎓 Graduated" : "❌ Still Studying"}
      </p>

      {/* List Rendering */}
      <h4>Skills:</h4>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default StudentCard;
