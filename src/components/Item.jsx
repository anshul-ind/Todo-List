import React from "react";
// @ts-ignore
import styles from "./app.module.css";

function Item({item , fooditem , setfooditem}){
    const handleDelete = (item) => {
        let newitem = fooditem.filter((fooditem) => fooditem !== item)
        setfooditem(newitem)
    }
    
    return(
        <>
        <div className={styles.fooditem}>
        <span className={styles.spanText}>{item}</span>
        <button className={styles.btn} 
        onClick={() => handleDelete(item)}>delete</button>
        </div>
        </>
    )
} export default Item;