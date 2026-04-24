import React from 'react'
import {useState} from 'react'
import "../cssfiles/testimonial.css"

const Testimonials = () => {
    const [currIdx,setCurrIdx]=useState(0);

    const testimonials = [{
        quote:"PRACTICE like you have never won and PERFORM like you have never lost",
        author:"SomeWiseMan"
    },{
        quote:"In this World,WINNING is EVERYTHING",
        author:"Akashi Seijiuro"
    },{
        quote:"The only one who can beat me is ME",
        author:"Aomine Daichi"
    }]

    const handlePrevClick = () =>{
        setCurrIdx((currIdx + testimonials.length -1)%testimonials.length);
    }

    const handleNextClick = () =>{
        setCurrIdx((currIdx+1)% testimonials.length);
    }

  return (
    <div className="testimonials">
        <div className="testimonials-quote">
            {testimonials[currIdx].quote}
        </div>
        <div className="testimonials-author">
            {testimonials[currIdx].author}
        </div>
        <div className="testimonials-nav">
            <button onClick={handlePrevClick}>Prev</button>
            <button onClick={handleNextClick}>Next</button>
        </div>
    </div>
  )
}

export default Testimonials