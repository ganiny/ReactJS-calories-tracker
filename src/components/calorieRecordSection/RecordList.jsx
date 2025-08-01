/*eslint-disable */
import { useContext, useEffect, useState } from "react";
import CalorieRecord from "./CalorieRecord";
// import "./RecordList.css";
// import styled from "styled-components";
import styles from "./RecordList.module.css";
import { AppContext } from "../../AppContext";
import { Link } from "react-router-dom";
// import AppContext from "../../app-context";

// const StyledRecordList = styled.ul`
//   list-style: none;
//   padding: 0;
//   border: 1px solid #ccc;
//   border-radius: 10px;

//   & li {
//     margin: 10px;
//   }
// `;

function RecordList({ records }) {
  const { totalCalories, setTotalCalories } = useContext(AppContext);
  // if (!records) return null;

  const recordList = records?.length ? (
    <ul className={styles["record-list"]}>
      {records.map((record) => (
        <li key={record.id}>
          <Link to={`${record.id}`}><CalorieRecord {...record} /></Link>
        </li>
      ))}
    </ul>
  ) : (
    <div className={styles.placeholder}>No Records Found</div>
  );

  useEffect(() => {
    if (records) {
      let total = 0;
      records.forEach((record) => {
        total += parseFloat(record.calories);
      });
      setTotalCalories(total);
    }
  }, [records]);

  return (
    <>
      {recordList}
      <label>Total Calories: {totalCalories}</label>
    </>
  );
}

export default RecordList;
