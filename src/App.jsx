
import React from 'react';
import { useState } from 'react';
import './App.css'
// @ts-ignore
import styles from "./components/app.module.css";
import Fooditems from './components/Fooditems';
import InputContainer from './components/InputContainer';


function App() {
  let [onchangevalue , setonchangevalue ] = useState('')
  let [fooditem , setfooditem ] = useState(["dalmakhni", "paneer", "rice", "roti"]) 
  

  const handleChange = (event) => {
    setonchangevalue(event.target.value)


   
    
  }

const handleClick = () => {
    let newitem = [...fooditem , onchangevalue]
    setfooditem(newitem)
    setonchangevalue('')
}


  return (
    <>
      <div className={styles.container}>
        <h1 className={styles.food}>Healthy Food Todo</h1>
        <InputContainer handleChange={handleChange} handleClick={handleClick} onchangevalue = {onchangevalue} />
        
        <Fooditems fooditem={fooditem} setfooditem={setfooditem} />
      </div>

    </>
  )
}

export default App;
