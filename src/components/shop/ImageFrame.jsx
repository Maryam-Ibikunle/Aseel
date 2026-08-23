import React from 'react'

const ImageFrame = ({image, name, description, price}) => {
  return (
    <div className='flex flex-col '>
        <img src={image} alt="product image" width={300} class="aspect-3/4"/>
        <p className='font-bold text-sm/4'>{name}</p>
        <p className='text-gray-900 text-sm/8 bg-yellow-500'>{description}</p>
        <p className='font-bold text-sm/4'>{price}</p>
    </div>
  )
}

export default ImageFrame