import { Calendar } from "../Script/Calendar";
import '../style/calendar.css';

export default function Home({ currentMonthMoment }) {  

    return (
        <div className="calendar">
            <table className="calendar-table">
                <Calendar currentMonthMoment={currentMonthMoment} />
            </table>
        </div>
    );
}

