import React from "react";
// @ts-ignore
import styles from "./app.module.css";

function InputContainer({handleChange , handleClick , onchangevalue}){
    return(
        <>
        <div className={styles.inputContainer}>
          <input type="text" placeholder='enter food-item' className={styles.foodinput}
          onChange={handleChange} value={onchangevalue}/>
        <button className={styles.btn} 
        onClick={handleClick}>add</button>
        </div>
        </>
    )
} 
 export  default InputContainer;