
import "./StatCard.css";

function StatCard({
    title,
    value,
    icon,
    description,
    progress,
    progressLabel
}) {
    return (
        <div className="stat-card">

            <div className="stat-card-top">
                <h3>{title}</h3>
                <span>{icon}</span>
            </div>

            <h2>{value}</h2>

            <p>{description}</p>

            {progress !== undefined && (
                <div className="stat-progress">

                    <div className="stat-progress-info">
                        <span>{progressLabel}</span>
                        <span>{progress}%</span>
                    </div>

                    <div className="stat-progress-track">
                        <div
                            className="stat-progress-fill"
                            style={{
                                width: `${Math.max(0, Math.min(100, progress))}%`
                            }}
                        ></div>
                    </div>

                </div>
            )}

        </div>
    );
}

export default StatCard;
