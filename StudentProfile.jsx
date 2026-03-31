import { useState } from "react";

function StudentProfile({ name, department, year }) {
  const [status, setStatus] = useState("Active");

  const changeStatus = () => {
    setStatus(status === "Active" ? "Inactive" : "Active");
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon blue">👤</div>
        <h2>Student Profile</h2>
      </div>
      <div className="card-body">
        <div className="profile-avatar">{initials}</div>
        <p className="profile-name">{name}</p>
        <p className="profile-sub">{department} · {year}</p>

        <div className="profile-grid">
          <div className="profile-field">
            <label>Department</label>
            <span>{department}</span>
          </div>
          <div className="profile-field">
            <label>Year</label>
            <span>{year}</span>
          </div>
        </div>

        <div className="status-row">
          <span className={`status-badge ${status === "Active" ? "active" : "inactive"}`}>
            <span className="status-dot"></span>
            {status}
          </span>
          <button className="btn" onClick={changeStatus}>
            Toggle Status
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentProfile;
