import { useState } from "react";
import "./Navbar.css";

function Navbar({
    notifications = [],
    onMarkAsRead,
    onClearNotifications,
    onDeleteNotification,
    theme,
    onThemeChange
}) {
    const [showNotifications, setShowNotifications] = useState(false);

    const unreadCount = notifications.filter(
        notification => !notification.read
    ).length;

    function toggleNotifications() {
        const willOpen = !showNotifications;

        setShowNotifications(willOpen);

        if (willOpen && onMarkAsRead) {
            onMarkAsRead();
        }
    }

    return (
        <header className="navbar">

            <div className="navbar-left">
                <h2>LifeQuest</h2>
            </div>

            <div className="navbar-right">

                {/* THEME BUTTON */}

                <button
                    className="theme-button"
                    onClick={onThemeChange}
                    title="Change Theme"
                    aria-label="Change Theme"
                >
                    {theme === "dark" ? "☀️" : "🌙"}
                </button>

                {/* NOTIFICATIONS */}

                <div className="notification-container">

                    <button
                        className="notification-button"
                        onClick={toggleNotifications}
                        aria-label="Notifications"
                        aria-expanded={showNotifications}
                    >
                        🔔

                        {unreadCount > 0 && (
                            <span className="notification-badge">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {/* NOTIFICATION PANEL */}

                    {showNotifications && (
                        <div className="notification-panel">

                            <div className="notification-panel-header">

                                <h3>Notifications</h3>

                                {notifications.length > 0 && (
                                    <button
                                        onClick={onClearNotifications}
                                    >
                                        Clear All
                                    </button>
                                )}

                            </div>

                            {notifications.length === 0 ? (

                                <p className="no-notifications">
                                    No notifications yet.
                                </p>

                            ) : (

                                <div className="notification-list">

                                    {notifications.map(notification => (

                                        <div
                                            className={`notification-item ${notification.read ? "read" : "unread"}`}
                                            key={notification.id}
                                        >

                                            <div className="notification-content">

                                                <p>
                                                    {notification.message}
                                                </p>

                                                <span>
                                                    {notification.time}
                                                </span>

                                            </div>

                                            <button
                                                onClick={() =>
                                                    onDeleteNotification(notification.id)
                                                }
                                                aria-label="Delete notification"
                                            >
                                                ×
                                            </button>

                                        </div>

                                    ))}

                                </div>

                            )}

                        </div>
                    )}

                </div>

            </div>

        </header>
    );
}

export default Navbar;