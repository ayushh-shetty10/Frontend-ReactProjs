import React from 'react'
import Counter from './components/Counter.jsx'
import Todo from './components/Todo.jsx'
import Meals from './components/Meals.jsx'
import Calculator from './components/Calculator.jsx'
import Togglecolor from './components/Togglecolor.jsx'
import Search from './components/Search.jsx'
import Testimonials from './components/Testimonials.jsx'
import {accordionData} from "./utils/Accordian.js"
import Accordian  from './components/Accordian.jsx'
import Form from './components/Form.jsx'
import Shoe from "./Filtering/Shoe.jsx"

const App = () => {


  return (
    <div>
      {/* <Counter /> */}
      {/* <Todo/> */}
      {/* <Meals /> */}
      {/* <Calculator /> */}
      {/* <Togglecolor /> */}
      {/* <Search /> */}
      {/* <Testimonials /> */}
      {/* <div className='accordion'>
        {accordionData.map(({title,content})=>(
          <Accordian title={title} content={content} />
        ))}
      </div> */}
      {/* <Form /> */}
      
      {/*Filtering shoes proj*/}
      <Shoe />
  

    </div>
  )
}

export default App