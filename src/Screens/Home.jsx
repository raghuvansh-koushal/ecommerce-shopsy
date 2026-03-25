import React from 'react'
import Navbar from '../Components/Navbar'
import ProductGrid from '../Components/ProductGrid'
import Carousel from '../Components/Carousel'


const Home = () => {
  return (
    <div className='h-screen w-screen'>
        <Navbar />
        <Carousel />
        <ProductGrid />
    </div>
  )
}

export default Home