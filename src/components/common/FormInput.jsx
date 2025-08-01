/*eslint-disable */
import { forwardRef } from "react";
import styles from "./FormInput.module.css";

const FormInput = forwardRef(
  ({ label, id, type, isValid, children, ...rest }, ref) => {
    const inputElement =
      type === "select" ? (
        <select
          id={id}
          className={`${styles["form-input"]} ${
            !isValid ? styles["error"] : ""
          }`}
          ref={ref}
          {...rest}
        >
          {children}
        </select>
      ) : (
        <input
          type={type}
          id={id}
          className={`${styles["form-input"]} ${
            !isValid ? styles["error"] : ""
          }`}
          ref={ref}
          {...rest}
        />
      );
    return (
      <>
        <label htmlFor={id}>{label}: </label>
        {inputElement}
      </>
    );
  }
);

export default FormInput;
