
import "./Habits.css";
import { useState, useEffect } from "react";

function Habits({
    selectedDate,
    onXPChange,
    onStatsChange,
    onCompletedChange,
    onAddActivity
}) {


    const [habits, setHabits] = useState(() => {

        try {
            const savedHabits = localStorage.getItem("lifequest-habits");

            if (savedHabits) {
                const parsedHabits = JSON.parse(savedHabits);

                if (Array.isArray(parsedHabits)) {
                    return parsedHabits.map(habit => ({
                        ...habit,
                        completedDates: Array.isArray(habit.completedDates)
                            ? habit.completedDates
                            : (habit.completed || habit.complated)
                                ? [selectedDate]
                                : []
                    }));
                }
            }
        } catch {
            return [];
        }

        return [
            {
                id: 1,
                name: "Read a book",
                target: "30 minutes",
                completedDates: []
            },
            {
                id: 2,
                name: "Practice coding",
                target: "1 hour",
                completedDates: []
            },
            {
                id: 3,
                name: "Exercise",
                target: "20 minutes",
                completedDates: []
            }
        ];
    });

    const [habitName, setHabitName] = useState("");
    const [habitTarget, setHabitTarget] = useState("");

    useEffect(() => {
        localStorage.setItem(
            "lifequest-habits",
            JSON.stringify(habits)
        );
    }, [habits]);

    useEffect(() => {
        onStatsChange(habits.length);
    }, [habits, onStatsChange]);

    const completedCount = habits.filter(
        habit => habit.completedDates.includes(selectedDate)
    ).length;
    useEffect(() => {
    onCompletedChange(completedCount);
}, [completedCount, onCompletedChange]);

    const progressPercentage = habits.length === 0
        ? 0
        : Math.round((completedCount / habits.length) * 100);

    const habitXP = completedCount * 10;

    useEffect(() => {
        onXPChange(habitXP);
    }, [habitXP, onXPChange]);

    function addHabit() {

        if (habitName.trim() === "") {
            alert("Please enter a habit name");
            return;
        }

        const newHabit = {
            id: Date.now(),
            name: habitName.trim(),
            target: habitTarget.trim() || "Daily",
            completedDates: []
        };

        setHabits(previousHabits => [
            ...previousHabits,
            newHabit
        ]);

        setHabitName("");
        setHabitTarget("");
    }
  function toggleHabit(id) {
    const selectedHabit = habits.find(habit => habit.id === id);

    if (!selectedHabit) return;

    const isCompleted = selectedHabit.completedDates.includes(selectedDate);

    if (onAddActivity) {
        if (isCompleted) {
            onAddActivity(
                "Habit Uncompleted",
                selectedHabit.name,
                "↩️"
            );
        } else {
            onAddActivity(
                "Habit Completed",
                selectedHabit.name,
                "🔥"
            );
        }
    }

    setHabits(previousHabits =>
        previousHabits.map(habit => {
            if (habit.id !== id) return habit;

            return {
                ...habit,
                completedDates: isCompleted
                    ? habit.completedDates.filter(
                        date => date !== selectedDate
                    )
                    : [...habit.completedDates, selectedDate]
            };
        })
    );
}

    function deleteHabit(id) {

        setHabits(previousHabits =>
            previousHabits.filter(habit => habit.id !== id)
        );
    }

    return (
        <section className="habits-panel">

            <h2>Daily Habits</h2>

            <p>Selected Date: {selectedDate}</p>

            <div className="habit-progress">

                <div className="progress-info">

                    <span>Daily Progress</span>

                    <span>
                        {completedCount}/{habits.length} Completed
                    </span>

                </div>

                <div className="progress-track">

                    <div
                        className="progress-fill"
                        style={{
                            width: `${progressPercentage}%`
                        }}
                    ></div>

                </div>

                <p>{progressPercentage}% Complete</p>

            </div>

            <div className="add-habit-form">

                <input
                    type="text"
                    placeholder="Enter habit name"
                    value={habitName}
                    onChange={(e) => setHabitName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter daily target"
                    value={habitTarget}
                    onChange={(e) => setHabitTarget(e.target.value)}
                />

                <button onClick={addHabit}>
                    + Add Habit
                </button>

            </div>

            <div className="habit-list">

                {habits.map(habit => {

                    const isCompleted = habit.completedDates.includes(selectedDate);

                    return (
                        <div
                            key={habit.id}
                            className={`habit-item ${isCompleted ? "completed" : ""}`}
                        >

                            <h3>{habit.name}</h3>

                            <p>Target: {habit.target}</p>

                            <button
                                onClick={() => toggleHabit(habit.id)}
                            >
                                {isCompleted
                                    ? "Mark Incomplete ↩"
                                    : "Mark Complete ✓"}
                            </button>

                            <button onClick={() => deleteHabit(habit.id)}>
                                Delete
                            </button>

                        </div>
                    );
                })}

                {habits.length === 0 && (
                    <p>No habits available. Add your first habit!</p>
                )}

            </div>

        </section>
    );
}

export default Habits;
