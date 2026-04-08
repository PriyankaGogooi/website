import { useState, useEffect } from "react";
import "./Skills.css";

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  useEffect(() => {
    fetch("/data/skills.json")
      .then((res) => res.json())
      .then((data) => setSkills(data))
      .catch((err) => console.error("Error loading skills:", err));

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoadingUsers(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoadingUsers(false);
      });
  }, []);

  return (
    <div className="skills-container">
      <h1>Skills</h1>
      <p>C++</p>
      <p>Python</p>
      <p>Java</p>
      <p>Javascript</p>
      <p>React</p>
      <div className="skillcard">
        {skills.map((s, idx) => (
          <div key={idx} className="timeline-item">{s}</div>
        ))}
      </div>

      <h1 className="uapi">Users list (From API)</h1>
      {loadingUsers ? (
        <p>Loading users...</p>
      ) : (
        <div className="dataapi">
          {users.map((user) => (
            <div className="idapi" key={user.id}>
              <strong>{user.name}</strong>
              <p>@{user.username}</p>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}