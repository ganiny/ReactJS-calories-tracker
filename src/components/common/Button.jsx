/*eslint-disable */
import styles from "./Button.module.css";
import { memo } from "react";

function Button({ children, style, ...rest }) {
  console.log("Rendering Button " + style);
  
  return (
    <button {...rest} className={styles[style]}>
      {children}
    </button>
  );
}

export default memo(Button); //memoizing the Button;
