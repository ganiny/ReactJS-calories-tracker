/*eslint-disable */
import { useEffect, useState, useReducer, useContext, useRef, useCallback, useMemo } from "react";
// import "./CaloriesRecordEdit.css";
// import ClickCounter from './ClickCounter';
// import styled from "styled-components";
import styles from "./CaloriesRecordEdit.module.css";
import { AppContext } from "../../AppContext";
import FormInput from "../common/FormInput";
import Button from "../common/Button";

const DEFAULT_VALUE = {
  id: true,
  meal: true,
  content: false,
  calories: false,
};

function formReducer(state, action) {
  const { field, value, extraValue } = action;

  let valid;

  switch (field) {
    case "content":
      valid =
        (value === "sport" && extraValue < 0) ||
        (value !== "sport" && extraValue >= 0);
      return {
        ...state,
        content: !!value,
        calories: valid,
      };

    case "calories":
      valid =
        (value < 0 && extraValue === "sport") ||
        (value >= 0 && extraValue !== "sport");
      return {
        ...state,
        calories: valid,
      };

    default:
      return {
        ...state,
        meal: !!value,
      };
  }
}

function CaloriesRecordEdit({ onFormSubmit, onFormClose }) {
  // const [calorieRecord, setCalorieRecord] = useState(DEFAULT_VALUE);
  // const [isDateValid, setIsDateValid] = useState(false);
  // const [isContentValid, setIsContentValid] = useState(false);
  // const [isCaloriesValid, setIsCaloriesValid] = useState(true);
  // const [dateValue, setDateValue] = useState();
  // const [mealValue, setMealValue] = useState();
  // const [contentValue, setContentValue] = useState();
  // const [calorieValue, setCalorieValue] = useState();
  // const [clickCounter, setClickCounter] = useState(0);

 
  const {
    currentDate,
    currentDateString,
    isDateValid,
    setCurrentDate,
    totalCalories,
  } = useContext(AppContext);
  const [formState, dispatchFn] = useReducer(formReducer, DEFAULT_VALUE);

  const contentRef = useRef();
  const mealRef = useRef();
  const caloriesRef = useRef();

  const { content: isContentValid, calories: isCaloriesValid } = formState;

  const isFormValid = useMemo(() => {
    return (
      isCaloriesValid && isDateValid && isContentValid
    );
  }, [ isCaloriesValid, isDateValid, isContentValid ]);

  

  useEffect(() => {
    if (!isContentValid) {
      contentRef.current.focus();
    }
  }, [isContentValid]);

  // setCalorieRecord({
  //   ...calorieRecord,
  //   id: 0,
  // });

  const onDateChangeHandler = (event) => {
    // setCalorieRecord({
    //   ...calorieRecord,
    //   date: event.target.value,
    // });
    // setIsDateValid(Boolean(event.target.value));
    setCurrentDate(event.target.value);
  };
  const onMealBlurHandler = (event) => {
    // setCalorieRecord({
    //   ...calorieRecord,
    //   meal: event.target.value,
    // });
    dispatchFn({
      field: "meal",
      value: event.target.value,
    });
  };
  const onContentBlurHandler = (event) => {
    // setCalorieRecord({
    //   ...calorieRecord,
    //   content: event.target.value,
    // });
    // setIsContentValid(Boolean(event.target.value));
    dispatchFn({
      field: "content",
      value: event.target.value,
      extraValue: caloriesRef.current.value,
    });
  };
  const onCalorieBlurHandler = (event) => {
    // setCalorieRecord({
    //   ...calorieRecord,
    //   calories: event.target.value,
    // });
    // setIsCaloriesValid(event.target.value >= 0);
    dispatchFn({
      field: "calories",
      value: event.target.value,
      extraValue: contentRef.current.value,
    });
  };

  // console.log(formState);
  // console.log(Object.keys(formState).reduce((acc, key) => {
  //   acc[key] = formState[key].value;
  //   return acc;
  // }));

  const onSubmitHandler = (event) => {
    event.preventDefault();

    onFormSubmit({
      date: currentDate,
      meal: mealRef.current.value,
      content: contentRef.current.value,
      calories: caloriesRef.current.value,
    });

    // setCalorieRecord(DEFAULT_VALUE);
  };

  const onCancelHandler = useCallback((event) => {
    onFormClose();
  },[isFormValid]);
  // const onDateChangeHandler = (event) => {
  //     setDateValue(event.target.value);
  // };
  // const onMealChangeHandler = (event) => {
  //     setMealValue(event.target.value);
  // };
  // const onContentChangeHandler = (event) => {
  //     setContentValue(event.target.value);
  // };
  // const onCalorieChangeHandler = (event) => {
  //     setCalorieValue(event.target.value);
  // };
  // const onSubmitHandler = (event)=>{
  //     event.preventDefault();
  //     console.log({
  //         dateValue,
  //         mealValue,
  //         contentValue,
  //         calorieValue
  //     });
  // };
  return (
    <form className={styles.form} action="#" onSubmit={onSubmitHandler}>
      <p className={styles.warning}>You spent {totalCalories} calories</p>
      <FormInput
        label="Date"
        id="date"
        type="date"
        value={currentDateString}
        onChange={onDateChangeHandler}
        isValid={isDateValid}
      />
      <FormInput
        label="Meal"
        id="meal"
        type="select"
        ref={mealRef}
        onBlur={onMealBlurHandler}
        isValid
      >
        <option value="Breakfast">Breakfast</option>
        <option value="Lunch">Lunch</option>
        <option value="Dinner">Dinner</option>
        <option value="Snack">Snack</option>
      </FormInput>
      <FormInput
        label="Content"
        id="content"
        type="text"
        isValid={isContentValid}
        onBlur={onContentBlurHandler}
        ref={contentRef}
      />
      <FormInput
        label="Calories"
        id="calories"
        type="number"
        isValid={isCaloriesValid}
        onBlur={onCalorieBlurHandler}
        ref={caloriesRef}
      />

      <div className={styles.footer}>
        <Button style="primary" disabled={!isFormValid}>Add Record</Button>
        <Button onClick={onCancelHandler} style="secondary" type="button">Cancel</Button>
      </div>
    </form>
  );
}

export default CaloriesRecordEdit;

// const StyledCaloriesRecordEdit = styled.form`
//   background-color: #d4e0ff;
//   padding: 20px;
//   border-radius: 10px;

//   & label {
//     color: #333;
//     margin-right: 30px;
//     margin-bottom: 10px;
//   }

//   & input[type="text"],
//   & input[type="number"],
//   & input[type="date"] {
//     background-color: #333;
//     color: #fff;
//     border: none;
//     padding: 10px;
//     border-radius: 5px;
//     width: 100%;
//     min-width: 255px;
//     margin-bottom: 20px;
//     font-size: 16px;
//     display: block;
//     box-sizing: border-box;
//   }

//   & input[type="number"].error {
//     border: 1px solid red;
//     background-color: white;
//     color: red;
//     outline: red;
//   }

//   & #calories {
//     border: ${({ caloriesCount }) => caloriesCount < 0 && "1px solid red"};
//     background-color: ${({ caloriesCount }) => caloriesCount < 0 && "white"};
//     color: ${({ caloriesCount }) => caloriesCount < 0 && "red"};
//     outline: ${({ caloriesCount }) => caloriesCount < 0 && "red"};
//   }

//   & select {
//     background-color: #333;
//     color: #fff;
//     border: none;
//     padding: 10px;
//     border-radius: 5px;
//     width: 100%;
//     min-width: 255px;
//     margin-bottom: 20px;
//     display: block;
//     box-sizing: border-box;
//   }

//   & .footer {
//     display: flex;
//   }

//   & .footer button {
//     background-color: white;
//     color: #012367;
//     display: block;
//     border: 3px solid #012367;
//     border-radius: 15px;
//     padding: 10px;
//     cursor: pointer;
//     flex-grow: 1;
//   }

//   @media (min-width: 768px) {
//     display: grid;
//     grid-template-columns: 1fr 1fr;
//     grid-template-rows: 1fr 1fr;
//     grid-gap: 20px;
//     grid-auto-flow: dense;
//     justify-items: center;
//     align-items: center;
//    & .footer button {
//      grid-column: 1 / -1;
//    }

//   }
// `;
