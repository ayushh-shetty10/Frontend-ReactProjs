import React from 'react'
import "./index.css"
import {useState} from "react"
import products from "./db/data.jsx"
import Sidebar from './Sidebar/Sidebar.jsx'
import Navigation from "./Navigation/Nav.jsx"
import Products from "./Products/Products.jsx"
import Recommended from "./Recommended/Recommended.jsx"
import Card from "./components/Card.jsx"

const Shoe = () => {

    const[selectedCategory,setSelectedCategory]= useState(null);
    const[query,setQuery]=useState("");

    //------INPUT FILTER-----
    const handleInputChange = (e) =>{
        setQuery(e.target.value);
    };

    const filteredItems = products.filter((product)=>product.title.toLowerCase().indexOf(query.toLowerCase())!==-1);

    //------RADIO FILTERING-----
    const handleChange = (e)=>{
        setSelectedCategory(e.target.value);
    };

    //------BUTTON FILTERING-----
    const handleClick=(e)=>{
        setSelectedCategory(e.target.value);

    };

    //------FILTER FUNCTIION----
    function filteredData(products,selected,query){
            let filteredProducts=products;

            if(query){
                filteredProducts=filteredItems;
            }

            if(selected){
                filteredProducts=filteredProducts.filter(({category,color,company,newPrice,title})=>
                  category===selected || color===selected  || company===selected ||newPrice===selected || title===selected
                );
            }

            return filteredProducts.map(({img,title,star,reviews,prevPrice,newPrice})=>(
                <Card 
                key={Math.random()}
                img={img}
                title={title}
                star={star}
                reviews={reviews}
                prevPrice={prevPrice}
                newPrice={newPrice}
                />
            ))
            

        }
        const result=filteredData(products,selectedCategory,query);


    

    
  return (
    <>
        <Sidebar handleChange={handleChange} />
        <Navigation query={query} handleInputChange={handleInputChange} />
        <Recommended handleClick={handleClick} />
        <Products result={result} /> 
        
    </>
  )
}

export default Shoe;

