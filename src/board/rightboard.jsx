// Language: JavaScript (React)
// Framework: React
// Packages: react-icons
import { CustomLink } from '../Script/link';
import { FiArrowRight } from "react-icons/fi";
import { FaNoteSticky } from "react-icons/fa6";
import { FaItunesNote } from "react-icons/fa";
import { SiSimpleanalytics } from "react-icons/si";
import { GiSkills } from "react-icons/gi";
import { AiOutlineQuestionCircle, AiOutlineExclamationCircle } from "react-icons/ai";
import { LuAlarmClock } from "react-icons/lu";
import Notes from '../components/notes';
import Timer from '../components/timer';
import Skill from '../components/skill';
import Spotify from '../components/spotify';
import Analysis from '../components/analysis';
import '../Style/rightboard.css'

// Function: This component represents the rightboard section of the application. It contains various tools and information links.
export default function Rightboard({ toggleRightboard, toggleComponents }) {
  return (
    <div className="rightboard-container">
      <FiArrowRight className="arrow-btn" onClick={toggleRightboard} />
      <div className="tool">
        <FaNoteSticky
          className="notes"
          onClick={() => toggleComponents("Notes", Notes)}
        />
        <LuAlarmClock className="timer"
          onClick={() => toggleComponents("Timer", Timer)}
        />
        <GiSkills className="skills"
          onClick={() => toggleComponents("Skill", Skill)}
        />
        <FaItunesNote className="Spotify"
          onClick={() => toggleComponents("Spotify", Spotify)}
        />
        <SiSimpleanalytics className="analysis"
          onClick={() => toggleComponents("Analysis", Analysis)}
        />
      </div>
      <hr />
      <div className="information">
        <ul>
          <CustomLink to="/about">
            <AiOutlineExclamationCircle />
          </CustomLink>
          <AiOutlineQuestionCircle className="question" />
        </ul>
      </div>
    </div>
  );
}