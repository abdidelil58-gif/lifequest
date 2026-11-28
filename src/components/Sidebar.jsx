import { useState } from "react";
import "./Sidebar.css";

function Sidebar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                className="menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle sidebar"
            >
                ☰
            </button>

            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
                <h2 className="logo">LifeQuest</h2>

                <nav className="sidebar-nav">
                    <a href="#" className="nav-link active">🏠 Dashboard</a>
                    <a href="#" className="nav-link">📋 My Tasks</a>
                    <a href="#" className="nav-link">🎯 Habits</a>
                    <a href="#" className="nav-link">🏆 Goals</a>
                    <a href="#" className="nav-link">📅 Calendar</a>
                    <a href="#" className="nav-link">👤 Profile</a>
                    <a href="#" className="nav-link">⚙️ Settings</a>
                </nav>

                <div className="sidebar-bottom">
                    <p>Level 1 Explorer</p>
                    <p>⭐ 0 XP</p>
                </div>
            </aside>

            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
}

export default Sidebar;