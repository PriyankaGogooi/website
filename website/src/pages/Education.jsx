import React from "react";
import "../index.css"; 

const Education = () => {
  const educationData = [
    {
      degree: "B.Tech in Computer Science and Engineering",
      institute: "Dhemaji Engineering College",
      duration: "2024 - 2028",
    },
    {
      degree: "Higher Secondary",
      institute: "Salt Brook Academy",
      duration: "2022 - 2024",
    },
    {
      degree: "High School",
      institute: "St. Stephen's High School",
      duration: "2010 - 2022",
    },
  ];

  return (
    <div className="education-container">
      <h1 className="education-title">Education Information</h1>

      {educationData.map((edu, index) => (
        <div key={index} className="education-card">
          <h2 className="degree">{edu.degree}</h2>
          <p className="institute">
            {edu.institute} <br />
            {edu.duration}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Education;