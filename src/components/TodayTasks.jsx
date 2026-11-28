import { useState, useEffect } from "react";
import "./TodayTasks.css";

function TodayTasks({
    selectedDate,
    onXPChange,
    onStatsChange,
    onCompletionChange,
    onAddActivity
}) {

    const [tasks, setTasks] = useState(() => {

        try {
            const savedTasks = localStorage.getItem("lifequest-tasks");

            if (savedTasks) {
                const parsedTasks = JSON.parse(savedTasks);

                if (Array.isArray(parsedTasks)) {
                    return parsedTasks.map(task => ({
                        ...task,
                        date: task.date || selectedDate
                    }));
                }
            }
        } catch {
            return [];
        }

        return [
            {
                id: 1,
                title: "Complete React lesson",
                category: "Learning",
                completed: false,
                date: selectedDate
            },
            {
                id: 2,
                title: "Practice JavaScript",
                category: "Programming",
                completed: false,
                date: selectedDate
            },
            {
                id: 3,
                title: "Read a book",
                category: "Personal Development",
                completed: false,
                date: selectedDate
            }
        ];
    });

    const [taskTitle, setTaskTitle] = useState("");
    const [taskCategory, setTaskCategory] = useState("");
    const [editingTaskId, setEditingTaskId] = useState(null);

    useEffect(() => {
        localStorage.setItem("lifequest-tasks", JSON.stringify(tasks));
    }, [tasks]);

    useEffect(() => {
        const completedTasks = tasks.filter(
            task => task.completed
        ).length;

        onXPChange(completedTasks * 10);
    }, [tasks, onXPChange]);

    useEffect(() => {
        const completedTasks = tasks.filter(
            task => task.completed
        ).length;

        onStatsChange({
            totalTasks: tasks.length,
            completedTasks
        });
    }, [tasks, onStatsChange]);

    const visibleTasks = tasks.filter(
        task => task.date === selectedDate
    );

    const completedCount = visibleTasks.filter(
        task => task.completed
    ).length;

    const completionRate = visibleTasks.length === 0
        ? 0
        : Math.round((completedCount / visibleTasks.length) * 100);

    useEffect(() => {
        onCompletionChange(completionRate);
    }, [completionRate, onCompletionChange]);

    function addTask() {

        if (taskTitle.trim() === "") {
            alert("Please enter a task title");
            return;
        }

        const newTask = {
            id: Date.now(),
            title: taskTitle.trim(),
            category: taskCategory.trim() || "General",
            completed: false,
            date: selectedDate
        };

        setTasks(previousTasks => [
            ...previousTasks,
            newTask
        ]);

        setTaskTitle("");
        setTaskCategory("");
    }

   function toggleTask(id) {

    const selectedTask = tasks.find(
        task => task.id === id
    );

    if (!selectedTask) return;

    if (!selectedTask.completed) {
        onAddActivity(
            "Task Completed",
            selectedTask.title,
            "✅"
        );
    }

    setTasks(previousTasks =>
        previousTasks.map(task =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        )
    );
}

    function deleteTask(id) {

        setTasks(previousTasks =>
            previousTasks.filter(task => task.id !== id)
        );

        if (editingTaskId === id) {
            setEditingTaskId(null);
            setTaskTitle("");
            setTaskCategory("");
        }
    }

    function editTask(task) {
        setTaskTitle(task.title);
        setTaskCategory(task.category);
        setEditingTaskId(task.id);
    }

    function updateTask() {

        if (taskTitle.trim() === "") {
            alert("Please enter a task title");
            return;
        }

        setTasks(previousTasks =>
            previousTasks.map(task =>
                task.id === editingTaskId
                    ? {
                        ...task,
                        title: taskTitle.trim(),
                        category: taskCategory.trim() || "General"
                    }
                    : task
            )
        );

        setTaskTitle("");
        setTaskCategory("");
        setEditingTaskId(null);
    }

    return (
        <section className="tasks-panel">

            <div className="tasks-panel-header">

                <h2>Today's Tasks</h2>

                <span>
                    {completedCount}/{visibleTasks.length} Completed
                </span>

            </div>

            <div className="add-task-form">

                <input
                    type="text"
                    placeholder="Enter task title"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Enter category"
                    value={taskCategory}
                    onChange={(e) => setTaskCategory(e.target.value)}
                />

                {editingTaskId === null ? (
                    <button onClick={addTask}>
                        + Add Task
                    </button>
                ) : (
                    <button onClick={updateTask}>
                        Update Task
                    </button>
                )}

            </div>

            <div className="task-list">

                {visibleTasks.map(task => (

                    <div
                        key={task.id}
                        className={`task-item ${task.completed ? "completed" : ""}`}
                    >

                        <button
                            className="task-check"
                            onClick={() => toggleTask(task.id)}
                            aria-label={`Complete ${task.title}`}
                        >
                            {task.completed ? "✓" : ""}
                        </button>

                        <div className="task-info">

                            <h3>{task.title}</h3>

                            <p>{task.category}</p>

                        </div>

                        <button
                            className="edit-task-btn"
                            onClick={() => editTask(task)}
                        >
                            Edit
                        </button>

                        <button
                            className="delete-task-btn"
                            onClick={() => deleteTask(task.id)}
                        >
                            Delete
                        </button>

                    </div>

                ))}

                {visibleTasks.length === 0 && (
                    <p>No tasks for this date. Add your first task!</p>
                )}

            </div>

        </section>
    );
}

export default TodayTasks;