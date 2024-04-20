// Language: JavaScript (React)
import { useState } from "react";
import moment from "moment";

const dayOfTheWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Function: This component represents the monthly view section in the application. It displays a calendar view for the current month.
export const MonthlyView = ({ currentMonthMoment }) => {
    let today = moment(); // Get the current date

    // Determine the first day of the current month and its weekday
    let firstDayOfMonth = currentMonthMoment.clone().startOf('month');
    let weekdayOfFirstDay = firstDayOfMonth.day();

    // State to track the selected day
    const [selectedDay, setSelectedDay] = useState(null);

    // State variables to store tasks, appointments, events, and goals
    const [tasks, setTasks] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [events, setEvents] = useState([]);
    const [goals, setGoals] = useState([]);

    // Function to handle day click
    const handleDayClick = (day) => {
        setSelectedDay(day.number); // Update the selected day only if it belongs to the current month
        // Filter tasks, appointments, events, and goals based on the selected date
        const selectedDate = moment(`${day.year}-${day.month + 1}-${day.number}`, 'YYYY-MM-DD');
        // Filter tasks for the selected date
        const filteredTasks = tasks.filter(task => moment(task.date).isSame(selectedDate, 'day'));
        // Filter appointments for the selected date
        const filteredAppointments = appointments.filter(appointment => moment(appointment.date).isSame(selectedDate, 'day'));
        // Filter events for the selected date
        const filteredEvents = events.filter(event => moment(event.date).isSame(selectedDate, 'day'));
        // Filter goals for the selected date
        const filteredGoals = goals.filter(goal => moment(goal.date).isSame(selectedDate, 'day'));
        // Log filtered items for demonstration
        console.log('Filtered Tasks:', filteredTasks);
        console.log('Filtered Appointments:', filteredAppointments);
        console.log('Filtered Events:', filteredEvents);
        console.log('Filtered Goals:', filteredGoals);
    };

    // Generate days for the current month
    let currentDays = [];
    for (let day = 0; day < 42; day++) {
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