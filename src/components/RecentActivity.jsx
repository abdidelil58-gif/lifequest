import "./RecentActivity.css";

function RecentActivity({ activities, onDeleteActivity, onClearActivity }) {
    return (
        <section className="activity-panel">

            <div className="activity-header">
                <div>
                    <h2>Recent Activity</h2>
                    <p>Your latest achievements and actions</p>
                    <span>{activities.length} activities</span>
                </div>

                {activities.length > 0 && (
                    <button onClick={onClearActivity}>
                        Clear All
                    </button>
                )}
            </div>

            {activities.length === 0 ? (
                <p className="empty-activity">
                    No recent activity yet. Complete a task to get started!
                </p>
            ) : (
                <div className="activity-list">

                    {activities.map(activity => (
                        <div className="activity-item" key={activity.id}>

                            <span className="activity-icon">
                                {activity.icon}
                            </span>

                            <div className="activity-details">
                                <h4>{activity.title}</h4>
                                <p>{activity.description}</p>
                            </div>

                            <span className="activity-time">
                                {activity.time}
                            </span>

                            <button
                                onClick={() => onDeleteActivity(activity.id)}
                            >
                                ×
                            </button>

                        </div>
                    ))}

                </div>
            )}

        </section>
    );
}

export default RecentActivity;