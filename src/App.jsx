import { useState, useEffect } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import TodayTasks from "./components/TodayTasks";
import Habits from "./components/Habits";
import Goals from "./components/Goals";
import Calendar from "./components/Calendar";
import XPProgress from "./components/XPProgress";
import RecentActivity from "./components/RecentActivity";

function App() {

    // SELECTED DATE
    const [selectedDate, setSelectedDate] = useState(() => {
        const today = new Date();

        return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    });

    // TASK STATISTICS
    const [taskStats, setTaskStats] = useState({
        totalTasks: 0,
        completedTasks: 0
    });

    // XP AND HABIT STATES
    const [taskXP, setTaskXP] = useState(0);
    const [habitXP, setHabitXP] = useState(0);
    const [totalHabits, setTotalHabits] = useState(0);
    const [completedHabits, setCompletedHabits] = useState(0);
    const [completionRate, setCompletionRate] = useState(0);

    // GOAL STATISTICS
    const [goalStats, setGoalStats] = useState({
        totalGoals: 0,
        completedGoals: 0
    });

    // ACTIVITIES
    const [activities, setActivities] = useState(() => {
        try {
            const savedActivities = localStorage.getItem("lifequest-activities");

            const parsedActivities = savedActivities
                ? JSON.parse(savedActivities)
                : [];

            return Array.isArray(parsedActivities)
                ? parsedActivities.filter(
                    activity => activity.title !== "Test Activity"
                )
                : [];

        } catch {
            return [];
        }
    });

    // NOTIFICATIONS
    const [notifications, setNotifications] = useState(() => {
        try {
            const saved = localStorage.getItem("lifequest-notifications");
            const parsed = saved ? JSON.parse(saved) : [];

            return Array.isArray(parsed) ? parsed : [];

        } catch {
            return [];
        }
    });

    // THEME
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem("lifequest-theme");

        return savedTheme === "light" ? "light" : "dark";
    });

    // XP CALCULATIONS
    const xp = taskXP + habitXP;

    const level = Math.floor(xp / 100) + 1;

    const currentLevelXP = xp % 100;

    const xpProgress = currentLevelXP;

    // TASK PROGRESS
    const taskProgress = taskStats.totalTasks === 0
        ? 0
        : Math.round(
            (taskStats.completedTasks / taskStats.totalTasks) * 100
        );

    // HABIT PROGRESS
    const habitProgress = totalHabits === 0
        ? 0
        : Math.round(
            (completedHabits / totalHabits) * 100
        );

    // GOAL PROGRESS
    const goalProgress = goalStats.totalGoals === 0
        ? 0
        : Math.round(
            (goalStats.completedGoals / goalStats.totalGoals) * 100
        );

    // ADD NOTIFICATION
    function addNotification(message) {
        const newNotification = {
            id: crypto.randomUUID(),
            message,
            time: new Date().toLocaleString(),
            read: false
        };

        setNotifications(previous => [
            newNotification,
            ...previous
        ].slice(0, 20));
    }

    // ADD ACTIVITY
    function addActivity(title, description, icon) {
        const newActivity = {
            id: crypto.randomUUID(),
            title,
            description,
            icon,
            time: new Date().toLocaleString()
        };

        setActivities(previous => [
            newActivity,
            ...previous
        ].slice(0, 10));

        addNotification(`${title}: ${description}`);
    }

    // DELETE ACTIVITY
    function deleteActivity(id) {
        setActivities(previousActivities =>
            previousActivities.filter(
                activity => activity.id !== id
            )
        );
    }

    // CLEAR ACTIVITIES
    function clearActivities() {
        setActivities([]);
    }

    // MARK NOTIFICATIONS AS READ
    function markNotificationsAsRead() {
        setNotifications(previous =>
            previous.map(notification => ({
                ...notification,
                read: true
            }))
        );
    }

    // DELETE ALL NOTIFICATIONS
    function deleteAllNotifications() {
        setNotifications([]);
    }

    // DELETE SINGLE NOTIFICATION
    function deleteNotification(id) {
        setNotifications(previous =>
            previous.filter(
                notification => notification.id !== id
            )
        );
    }

    // TOGGLE THEME
    function toggleTheme() {
        setTheme(previous =>
            previous === "dark" ? "light" : "dark"
        );
    }

    // SAVE ACTIVITIES
    useEffect(() => {
        localStorage.setItem(
            "lifequest-activities",
            JSON.stringify(activities)
        );
    }, [activities]);

    // SAVE NOTIFICATIONS
    useEffect(() => {
        localStorage.setItem(
            "lifequest-notifications",
            JSON.stringify(notifications)
        );
    }, [notifications]);

    // SAVE AND APPLY THEME
    useEffect(() => {
        document.body.setAttribute("data-theme", theme);

        localStorage.setItem("lifequest-theme", theme);
    }, [theme]);

    // UI
    return (
        <div className="app">

            <Sidebar />

            <main className="main-content">

                <Navbar
                    notifications={notifications}
                    onMarkAsRead={markNotificationsAsRead}
                    onClearNotifications={deleteAllNotifications}
                    onDeleteNotification={deleteNotification}
                    theme={theme}
                    onThemeChange={toggleTheme}
                />

                <XPProgress xp={xp} />

                <h1>LifeQuest Dashboard</h1>

                <p>Your productivity journey starts here.</p>

                {/* STATISTICS */}

                <section className="stats-grid">

                    <StatCard
                        title="Total Tasks"
                        value={taskStats.totalTasks}
                        icon="📋"
                        description="All your tasks"
                    />

                    <StatCard
                        title="Completed Tasks"
                        value={`${taskStats.completedTasks}/${taskStats.totalTasks}`}
                        icon="✅"
                        description="Task completion progress"
                        progress={taskProgress}
                        progressLabel="Task Progress"
                    />

                    <StatCard
                        title="Active Habits"
                        value={totalHabits}
                        icon="🔥"
                        description={`${completedHabits} habits completed today`}
                        progress={habitProgress}
                        progressLabel="Habit Progress"
                    />

                    <StatCard
                        title="Current Level"
                        value={level}
                        icon="🏆"
                        description={`${currentLevelXP}/100 XP to next level`}
                        progress={xpProgress}
                        progressLabel="Level Progress"
                    />

                    <StatCard
                        title="Daily Completion"
                        value={`${completionRate}%`}
                        icon="📊"
                        description="Today's task progress"
                        progress={completionRate}
                        progressLabel="Daily Progress"
                    />

                    <StatCard
                        title="Completed Goals"
                        value={`${goalStats.completedGoals}/${goalStats.totalGoals}`}
                        icon="🎯"
                        description="Goals achieved"
                        progress={goalProgress}
                        progressLabel="Goal Progress"
                    />

                </section>

                {/* TASKS */}

                <TodayTasks
                    selectedDate={selectedDate}
                    onXPChange={setTaskXP}
                    onStatsChange={setTaskStats}
                    onCompletionChange={setCompletionRate}
                    onAddActivity={addActivity}
                />

                {/* CALENDAR */}

                <Calendar
                    selectedDate={selectedDate}
                    onDateSelect={setSelectedDate}
                />

                {/* HABITS */}

                <Habits
                    selectedDate={selectedDate}
                    onXPChange={setHabitXP}
                    onStatsChange={setTotalHabits}
                    onCompletedChange={setCompletedHabits}
                    onAddActivity={addActivity}
                />

                {/* GOALS */}

                <Goals
                    onStatsChange={setGoalStats}
                    onAddActivity={addActivity}
                />

                {/* RECENT ACTIVITY */}

                <RecentActivity
                    activities={activities}
                    onDeleteActivity={deleteActivity}
                    onClearActivity={clearActivities}
                />

            </main>

        </div>
    );
}

export default App;