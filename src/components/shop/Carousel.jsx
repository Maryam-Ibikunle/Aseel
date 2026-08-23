import React from 'react'
import useEmblaCarousel from "embla-carousel-react";
import { useEffect } from 'react';

const Carousel = ({products}) => {

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: "start",
      });
      
      useEffect(() => {
        if (emblaApi) {
          console.log("Embla initialized!");
        }
      }, [emblaApi]);

      useEffect(() => {
        if (!emblaApi) return;
      
        console.log("Can scroll:", emblaApi.canScrollNext());
        console.log("Snap count:", emblaApi.scrollSnapList().length);
      }, [emblaApi]);
  return (
    <div className='overflow-hidden sm:hidden' ref={emblaRef}>
        <div className='flex bg-white rounded-lg shadow-md '>
            {products.map((product)=>(
                <div key={product.id} className='flex-none w-[85%] px-2'>
                    <div>
                        <img className="pt-10 rounded-lg" src={product.img}></img>
                        <div className="p-4">
                            <h2 className="font-semibold text-center">{product.name}</h2>
                            <p className=" text-gray-600 text-sm text-center">{product.description}</p>
                            <p className="mt-3 font-bold text-center">{product.price}</p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
        
    </div>
  )
}

export default Carousel