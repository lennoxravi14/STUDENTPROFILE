function ActivityList({ activities }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon green">📋</div>
        <h2>Activities</h2>
      </div>
      <div className="card-body">
        {activities.map((activity, index) => (
          <div className="activity-item" key={index}>
            <div className="activity-num">{index + 1}</div>
            <span className="activity-name">{activity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ActivityList;
