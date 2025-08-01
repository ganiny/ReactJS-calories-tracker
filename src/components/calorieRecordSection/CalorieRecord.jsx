/* eslint-disable */
// import "./CalorieRecord.css";
import CalorieRecordDate from "./CalorieRecordDate";
import StyledRecordCell from "../common/StyledRecordCell";
import { useState } from "react";
import styles from "./CalorieRecord.module.css";
import { useNavigate } from "react-router-dom";

function CalorieRecord({ id, date, meal, content, calories }) {
  // const [currentCalories, setCurrentCalories] = useState(calories);
  // const calorieClickHandler = () => {
  //   console.log("current calories Event Fired!");
  //   setCurrentCalories(currentCalories + 10);
  // };
  

  return (
    <ul className={styles.record}>
      <li>
        <CalorieRecordDate date={date} />
      </li>
      <li>{meal}</li>
      <li>{content}</li>
      <li className={styles["record-calories"]}>
        <StyledRecordCell>{calories}</StyledRecordCell>
      </li>
    </ul>
  );
}

export default CalorieRecord;
