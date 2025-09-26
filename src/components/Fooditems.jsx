import React from 'react'
// @ts-ignore
import styles from "./app.module.css";
import Item from './Item';

const Fooditems = ({fooditem , setfooditem}) => {
  return (
    <>
      {fooditem.map((item) => (
      <Item item={item} key={item} fooditem={fooditem} setfooditem={setfooditem}  />
      ))}
    </>
  )
}


export default Fooditems