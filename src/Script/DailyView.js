// Language: JavaScript (React)
import { useState } from "react";
import moment from "moment";

const hoursOfDay = [...Array(24).keys()];

// Function: This component represents the daily view section in the application. It displays time slots for each hour of the day.
export const DailyView = ({ currentMonthMoment }) => {
    const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);
    let today = moment();
    const generateTimeSlots = () => {
        let timeSlots = hoursOfDay.map((hour) => currentMonthMoment.clone().set({ hour }));
        return timeSlots;
    };

    const handleTimeSlotClick = (timeSlot) => {
        setSelectedTimeSlot(timeSlot);
    };

    const timeSlots = generateTimeSlots();

    return (
        <tbody>
            <tr className="table-header">
                <th>Time</th>
            </tr>
            {timeSlots.map((timeSlot, index) => (
                <tr key={index} className="table-content">
                    <th>{timeSlot.format('LT')}</th>
                </tr>
            ))}
        </tbody>
    );
};

export default DailyView;