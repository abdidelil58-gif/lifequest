import "./XPProgress.css";

function XPProgress({ xp }) {

    const level = Math.floor(xp / 100) + 1;

    const currentLevelXP = xp % 100;

    const progress = currentLevelXP;

    return (
        <section className="xp-panel">

            <div className="xp-header">
                <div>
                    <h2>Level {level} Explorer</h2>
                    <p>Keep completing your quests!</p>
                </div>

                <h2>{xp} XP ⭐</h2>
            </div>

            <div className="xp-progress-track">

                <div
                    className="xp-progress-fill"
                    style={{ width: `${progress}%` }}
                ></div>

            </div>

            <p>
                {currentLevelXP}/100 XP to Level {level + 1}
            </p>

        </section>
    );
}

export default XPProgress;