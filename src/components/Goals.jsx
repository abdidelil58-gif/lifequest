
import { useState, useEffect } from "react";
import "./Goals.css";

function Goals({ onStatsChange, onAddActivity }) {

    const [goals, setGoals] = useState(() => {

        try {
            const savedGoals = localStorage.getItem("lifequest-goals");

            if (savedGoals) {
                const parsedGoals = JSON.parse(savedGoals);

                if (Array.isArray(parsedGoals)) {
                    return parsedGoals;
                }
            }
        } catch {
            return [];
        }

        return [
            {
                id: 1,
                title: "Master React",
                description: "Learn React and build projects.",
                deadline: "2026-12-30",
                progress: 40
            },
            {
                id: 2,
                title: "Build Portfolio",
                description: "Create a professional developer portfolio.",
                deadline: "2027-01-15",
                progress: 60
            },
            {
                id: 3,
                title: "Learn TypeScript",
                description: "Understand TypeScript fundamentals.",
                deadline: "2027-02-20",
                progress: 20
            }
        ];
    });

    const [goalTitle, setGoalTitle] = useState("");
    const [goalDescription, setGoalDescription] = useState("");
    const [goalDeadline, setGoalDeadline] = useState("");
    const [editingGoalId, setEditingGoalId] = useState(null);

    useEffect(() => {
        localStorage.setItem(
            "lifequest-goals",
            JSON.stringify(goals)
        );
    }, [goals]);

    useEffect(() => {

        const completedGoals = goals.filter(
            goal => Number(goal.progress) === 100
        ).length;

        onStatsChange({
            totalGoals: goals.length,
            completedGoals
        });

    }, [goals, onStatsChange]);

    function addGoal() {

        if (goalTitle.trim() === "") {
            alert("Please enter a goal title");
            return;
        }

        const newGoal = {
            id: Date.now(),
            title: goalTitle.trim(),
            description: goalDescription.trim(),
            deadline: goalDeadline || "Not set",
            progress: 0
        };

        setGoals(previousGoals => [
            ...previousGoals,
            newGoal
        ]);

        if (onAddActivity) {
            onAddActivity(
                "New Goal Added",
                newGoal.title,
                "🎯"
            );
        }

        clearForm();
    }

    function editGoal(goal) {

        setGoalTitle(goal.title);
        setGoalDescription(goal.description || "");

        setGoalDeadline(
            goal.deadline === "Not set" || goal.deadline === "not yet"
                ? ""
                : goal.deadline
        );

        setEditingGoalId(goal.id);
    }

    function updateGoal() {

        if (goalTitle.trim() === "") {
            alert("Please enter the goal title");
            return;
        }

        const updatedTitle = goalTitle.trim();

        setGoals(previousGoals =>
            previousGoals.map(goal =>
                goal.id === editingGoalId
                    ? {
                        ...goal,
                        title: updatedTitle,
                        description: goalDescription.trim(),
                        deadline: goalDeadline || "Not set"
                    }
                    : goal
            )
        );

        if (onAddActivity) {
            onAddActivity(
                "Goal Updated",
                updatedTitle,
                "✏️"
            );
        }

        clearForm();
    }

    function deleteGoal(id) {

        const selectedGoal = goals.find(goal => goal.id === id);

        if (!selectedGoal) return;

        setGoals(previousGoals =>
            previousGoals.filter(goal => goal.id !== id)
        );

        if (onAddActivity) {
            onAddActivity(
                "Goal Deleted",
                selectedGoal.title,
                "🗑️"
            );
        }

        if (editingGoalId === id) {
            clearForm();
        }
    }

    function updateProgress(id, progress) {

        const validProgress = Math.max(
            0,
            Math.min(100, Number(progress))
        );

        const selectedGoal = goals.find(goal => goal.id === id);

        if (!selectedGoal) return;

        const wasCompleted = Number(selectedGoal.progress) === 100;
        const isNowCompleted = validProgress === 100;

        if (!wasCompleted && isNowCompleted && onAddActivity) {
            onAddActivity(
                "Goal Completed",
                selectedGoal.title,
                "🏆"
            );
        }

        if (wasCompleted && !isNowCompleted && onAddActivity) {
            onAddActivity(
                "Goal Reopened",
                selectedGoal.title,
                "↩️"
            );
        }

        setGoals(previousGoals =>
            previousGoals.map(goal =>
                goal.id === id
                    ? { ...goal, progress: validProgress }
                    : goal
            )
        );
    }

    function clearForm() {

        setGoalTitle("");
        setGoalDescription("");
        setGoalDeadline("");
        setEditingGoalId(null);
    }

    return (
        <section className="goal-panel">

            <h2>My Goals 🎯</h2>

            <div className="add-goal-form">

                <input
                    type="text"
                    placeholder="Enter your goal"
                    value={goalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                />

                <textarea
                    placeholder="Describe your goal"
                    value={goalDescription}
                    onChange={(e) => setGoalDescription(e.target.value)}
                />

                <input
                    type="date"
                    value={goalDeadline}
                    onChange={(e) => setGoalDeadline(e.target.value)}
                />

                {editingGoalId === null ? (

                    <button onClick={addGoal}>
                        + Add Goal
                    </button>

                ) : (

                    <>
                        <button onClick={updateGoal}>
                            Update Goal
                        </button>

                        <button onClick={clearForm}>
                            Cancel
                        </button>
                    </>

                )}

            </div>

            <div className="goal-list">

                {goals.map(goal => (

                    <div className="goal-card" key={goal.id}>

                        <h3>{goal.title}</h3>

                        <p>
                            {goal.description || "No description provided."}
                        </p>

                        <p>Deadline: {goal.deadline}</p>

                        {Number(goal.progress) === 100 ? (

                            <p className="goal-completed">
                                Completed ✓
                            </p>

                        ) : (

                            <p className="goal-active">
                                In Progress
                            </p>

                        )}

                        <div className="goal-progress">

                            <div
                                className="goal-progress-fill"
                                style={{
                                    width: `${goal.progress}%`
                                }}
                            ></div>

                        </div>

                        <p>{goal.progress}% Completed</p>

                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={goal.progress}
                            onChange={(e) =>
                                updateProgress(goal.id, e.target.value)
                            }
                        />

                        <div className="goal-actions">

                            <button onClick={() => editGoal(goal)}>
                                Edit
                            </button>

                            <button onClick={() => deleteGoal(goal.id)}>
                                Delete
                            </button>

                        </div>

                    </div>

                ))}

                {goals.length === 0 && (
                    <p>No goals available. Add your first goal!</p>
                )}

            </div>

        </section>
    );
}

export default Goals;
