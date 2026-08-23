import NavBar from "../components/layout/NavBar";
import Carousel from "../components/shop/Carousel";
import ImageFrame from "../components/shop/ImageFrame";
import Footer from "../components/layout/Footer";
import Text from "../components/shop/Text";
import abayabackview from "../assets/abayabackview.PNG"
import green from "../assets/green.jpg"
import floral from "../assets/floral.PNG"
import orange from "../assets/orange.PNG"
import brown from "../assets/brown.jpg"
import white from "../assets/white.jpg"
import biege from "../assets/biege.jpg"
import { useState } from "react";

import React from 'react'
import { div } from "framer-motion/client";

const ShopPage = () => {
    console.log("helloooo")


    const products = [
        {id:1, img: green, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:2, img: floral, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:3, img: brown, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:4, img: biege, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:5, img: orange, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:6, img: white, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:7, img: green, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:8, img: floral, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:9, img: brown, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000},
        {id:10, img: biege, name: "Open Classique", description: "distinctio illum, tempora reiciendis", price: 32000}
    ]
    

    const [showAll, setShowAll] = useState(false)
    const displayedProducts = showAll ? products: products.slice(0,6)



  return (
    <div>
        <NavBar/>
        <Text/>
        <Carousel products={products}/>
        <div className="hidden mt-10 sm:flex sm:flex-wrap gap-6 justify-center pb-10">{displayedProducts.map((product, index)=>(
            <div key={product.id} className={`w-full p-5 sm:w-[48%] lg:w-[31%] bg-white rounded-lg shadow-md overflow-hidden flex flex-col items-center ${!showAll && index === 4 ? "lg:mt-30":""} ${!showAll && index===5 ? "lg:mt-60":""}`} >

                <img src={product.img} className="h-140 object-cover rounded-lg"/>
                <div className="p-4">
                    <h2 className="text-lg font-semibold text-center">{product.name}</h2>
                    <p className=" text-gray-600 text-sm mt-2 text-center">{product.description}</p>
                    <p className="mt-3 font-bold text-xl text-center">{product.price}</p>
                </div>
                
            </div>
        ))}
        
        </div>
        {products.length > 6  && (
            <div className="hidden sm:flex my-10 justify-center">
                <button onClick={()=>{setShowAll(!showAll)}} className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition">
                    {showAll?"Show Less" : "Load More"}
                </button>
            </div>
        )}
        <Footer/>
    </div>
  )
}

export default ShopPage