import { MonthlyView } from "../Script/MonthlyView.js";
import DailyView from "../Script/DailyView.js";
import { WeeklyView } from "../Script/WeeklyView.js";
import '../Style/calendar.css';

export default function Home({ currentMonthMoment, view }) {
    let componentToRender;

    switch (view) {
        case 'Daily':
            componentToRender = <DailyView currentMonthMoment={currentMonthMoment} />;
            break;
        case 'Weekly':
            componentToRender = <WeeklyView currentMonthMoment={currentMonthMoment} />;
            break;
        case 'Monthly':
            componentToRender = <MonthlyView currentMonthMoment={currentMonthMoment} />;
            break;
        default:
            componentToRender = <MonthlyView currentMonthMoment={currentMonthMoment} />;
            break;
    }

    return (
        <div className="calendar">
            <table className="calendar-table">
                {componentToRender}
            </table>
        </div>
    );
}