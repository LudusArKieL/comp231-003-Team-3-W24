// Language: JavaScript (React)
import { useState } from "react";
import moment from "moment";

const dayOfTheWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hoursOfDay = [...Array(24).keys()];

// Function: This component represents a weekly view of a calendar.
export const WeeklyView = ({ currentMonthMoment }) => {
    const [selectedDay, setSelectedDay] = useState(null);
    let today = moment();
    let firstDayOfMonth = currentMonthMoment.clone();
    let weekdayOfFirstDay = firstDayOfMonth.day();
    let numberOfDays = 7;
    let currentDays = [];

    for (let day = 0; day < numberOfDays; day++) {
        if (day === 0 && weekdayOfFirstDay === 0) {
            firstDayOfMonth.subtract(7, 'days');
        } else if (day === 0) {
            firstDayOfMonth.add(day - weekdayOfFirstDay, 'days');
        } else {
            firstDayOfMonth.add(1, 'day');
        }

        let calendarDay = {
            currentMonth: firstDayOfMonth.month() === currentMonthMoment.month(),
            date: firstDayOfMonth.clone(), // Clone the moment object to avoid mutating it
            month: firstDayOfMonth.month(),
            number: firstDayOfMonth.date(),
            today: firstDayOfMonth.isSame(today, 'day'), // Check if it's the current day
            selected: firstDayOfMonth.date() === selectedDay, // Check if it's the current day
            year: firstDayOfMonth.year()
        };
        currentDays.push(calendarDay);
    }

    const handleDayClick = (day) => {
        setSelectedDay(day.number);
    };

    // Group days by week
    let weeks = [];
    let week = [];
    currentDays.forEach((day, index) => {
        week.push(day);
        if ((index + 1) % 7 === 0 || index === currentDays.length - 1) {
            weeks.push(week);
            week = [];
        }
    });

    return (
        <tbody>
            <tr className="table-header">
                <th></th> {/* Empty cell for the hours column */}
                {dayOfTheWeek.map((weekday, index) => (
                    <th key={index} className="weekday"><p>{weekday}</p></th>
                ))}
            </tr>
            {/* Rows for the hours */}
            {hoursOfDay.map((hour) => (
                <tr key={hour} className="table-content">
                    {/* Display the hour in the first column */}
                    <td className="hour-cell"><p>{hour}:00</p></td>
                </tr>
            ))}
            {/* Rows for the days */}
            {weeks.map((week, weekIndex) => (
                <tr key={weekIndex} className="table-content">
                    {week.map((day, dayIndex) => (
                        <td key={dayIndex} className="calendar-day">
                            <div className={"day-cell"
                                + (day.currentMonth ? " current" : "")
                                + (day.today ? " selected" : "")
                                + (day.selected && day.currentMonth ? " selected" : "")}
                                onClick={() => handleDayClick(day)}>
                                <p>{day.number}</p>
                            </div>
                        </td>
                    ))}
                </tr>
            ))}
        </tbody>
    )
};