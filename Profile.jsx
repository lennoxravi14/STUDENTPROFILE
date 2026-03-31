import StudentProfile from "../components/StudentProfile";
import ActivityList from "../components/ActivityList";

const studentData = {
  name: "Lennox Ravi",
  department: "Computer Science",
  year: "3rd Year",
};

const activityData = [
  "Coding Competition",
  "Hackathon",
  "Technical Workshop",
  "Open Source Contribution",
];

function Profile() {
  return (
    <div className="page">
      <StudentProfile
        name={studentData.name}
        department={studentData.department}
        year={studentData.year}
      />
      <ActivityList activities={activityData} />
    </div>
  );
}

export default Profile;
