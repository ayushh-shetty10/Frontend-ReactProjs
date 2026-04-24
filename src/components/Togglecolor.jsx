import React from 'react'
import {useState} from 'react'
import "../cssfiles/toggle.css"

const Togglecolor = () => {

    const [backgroundColors,setBackgroundColor]=useState("white");
   const [textColor,setTextColor]=useState("#1b1b1b");
   const [buttonStyle,setButtonStyle] =useState("white");

    const handleClick=()=>{
        setTextColor(textColor==="#1b1b1b"? "#ffa31a" : "#1b1b1b");
        setBackgroundColor(backgroundColors==="white"? "#1b1b1b" : "white");
        setButtonStyle(backgroundColors==="white"? "#1b1b1b" : "white");

    }

  return (
   <section style={{backgroundColor:backgroundColors,color:textColor}}>
    <button onClick={handleClick} style={{backgroundColor:buttonStyle,color:textColor,border:`2px solid ${textColor}` }}>
        {backgroundColors == "#1b1b1b"? "Black Theme" : "White Theme"}
    </button>
    <section className="content">
        <h1>Welcome to <br/>The Real World...</h1>
    </section>

   </section>
  )
}

export default Togglecolor