import React from 'react';
import Wishlist from './Wishlist';
import Star from './Icons/Star';
import { Link } from 'react-router-dom';

const ProductCard = ({ data }) => {
  // console.log(data);
  const { title, category, price, rating, brand,thumbnail , id} = data;
  return (
     
    <Link to={`/products/${id}`} className=" text-black relative border-2 border-solid border-gray-300 rounded-lg p-3 bg-green-50 ">
      <div className="absolute top-2 right-2 bg-white"> <Wishlist/></div>
      <img className="text-black h-65 w-10/12 object-cover" src={thumbnail} alt={title} />
            <p className="text-gray-600 text-xl text-grey-300 font-semibold">{title}</p>
      <p className="text-black  pt-2 text-center text-m text-grey-700 font-semibold">{category}</p>
      <div className="flex items-center justify-between">
        <p className="text-sm text-grey-300 font-semibold">{brand}</p>
      <p className="flex text-sm text-grey-300 font-semibold"><Star fill={"orange"} />Rating:{rating}</p>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-sm text-grey-300 font-semibold">Price:{price}</p>
      <button type="button" className=" rounded-2xl text-white bg-gradient-to-r from-cyan-900 to-blue-500  dark:focus:ring-cyan-800 font-medium rounded-base text-sm px-4 py-2.5 text-center leading-5 rounded-base">Add to Cart</button>
      </div>
    </Link>
  )
}

export default ProductCard;


// 