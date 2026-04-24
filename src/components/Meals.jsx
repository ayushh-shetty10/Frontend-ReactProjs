import React from 'react'
import { useState,useEffect } from 'react'
//import "../cssfiles/meals.css"
import axios from "axios"

const Meals = () => {

    const [item,setItem]=useState([]);

    useEffect(()=>{
       axios.get("https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood")
       .then((res)=>{
        setItem(res.data.meals);
        
       })
       .catch((e)=>console.log(e));

    },[])

    const itemslist= item.map(({strMeal,strMealThumb,idMeal})=>(
        <section calssName="card">
            <img src={strMealThumb} alt="strMeal"></img>
            <section calssName="content">
                <p>{strMeal}</p>
                <p>#{idMeal}</p>
            </section>
        </section>
    ))

  return (
    <div className="items-container">{itemslist}</div>
  )
}

export default Meals