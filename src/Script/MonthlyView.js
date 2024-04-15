// Language: JavaScript (React)
import { useState } from "react";
import moment from "moment";

const dayOfTheWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const hoursOfDay = [...Array(24).keys()];

// Function: This component represents the monthly view section in the application. It displays a calendar view for the current month.
export const MonthlyView = ({ currentMonthMoment }) => {
    let today = moment(); // Get the current date

    // Determine the first day of the current month and its weekday
    let firstDayOfMonth = currentMonthMoment.clone().startOf('month');
    let weekdayOfFirstDay = firstDayOfMonth.day();

    // State to track the selected day
    let [selectedDay, setSelectedDay] = useState(null);

    // Generate days for the current month
    let currentDays = [];
    for (let day = 0; day < 35; day++) {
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
            selected: firstDayOfMonth.date() === selectedDay, // Check if it's the selected day
            year: firstDayOfMonth.year()
        };
        currentDays.push(calendarDay);
    }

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

    // Function to handle day click
    const handleDayClick = (day) => {
        setSelectedDay(day.number); // Update the selected day only if it belongs to the current month
    };

    return (
        <tbody>
            <tr className="table-header">
                {dayOfTheWeek.map((weekday, index) => (
                    <th key={index} className="weekday"><p>{weekday}</p></th>
                ))}
            </tr>
            {
                weeks.map((week, weekIndex) => (
                    <tr key={weekIndex} className="table-content">
                        {week.map((day, dayIndex) => (
                            <td key={dayIndex} className={"calendar-day"
                                + (day.currentMonth ? " current" : "")
                                + (day.today ? " selected" : "")
                                + (day.selected && day.currentMonth ? " selected" : "")}
                                onClick={() => handleDayClick(day)}> {/* Pass only the date property */}
                                <p>{day.number}</p>
                            </td>
                        ))}
                    </tr>
                ))
            }
        </tbody>
    );
};