import { useState } from "react";
import "./Calendar.css";

function Calendar({ selectedDate, onDateSelect }) {

    const [currentDate, setCurrentDate] = useState(() => {
        const [year, month, day] = selectedDate.split("-").map(Number);
        return new Date(year, month - 1, day);
    });

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const monthName = currentDate.toLocaleString("default", {
        month: "long",
        year: "numeric"
    });

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const calendarDays = [
        ...Array(firstDay).fill(null),
        ...Array.from(
            { length: daysInMonth },
            (_, index) => index + 1
        )
    ];

    const today = new Date();

    function changeMonth(amount) {
        setCurrentDate(new Date(year, month + amount, 1));
    }

    return (
        <section className="calendar-panel">

            <div className="calendar-header">

                <h2>My Calendar</h2>

                <div className="calendar-navigation">

                    <button onClick={() => changeMonth(-1)}>
                        Previous
                    </button>

                    <h3>{monthName}</h3>

                    <button onClick={() => changeMonth(1)}>
                        Next
                    </button>

                </div>

            </div>

            <div className="calendar-grid">

                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                    <div className="calendar-weekday" key={day}>
                        {day}
                    </div>
                ))}

                {calendarDays.map((day, index) => {

                    const dateKey = day
                        ? `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
                        : "";

                    const isToday =
                        day === today.getDate() &&
                        month === today.getMonth() &&
                        year === today.getFullYear();

                    return (
                        <div
                            key={index}
                            className={`calendar-day ${isToday ? "today" : ""} ${selectedDate === dateKey ? "selected" : ""}`}
                            onClick={() => day && onDateSelect(dateKey)}
                        >
                            {day}
                        </div>
                    );
                })}

            </div>

            <p className="selected-date">
                Selected Date: {selectedDate}
            </p>

        </section>
    );
}

export default Calendar;