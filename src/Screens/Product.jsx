import React from 'react'

const Product = ({idNum}) => {
 async function getProduct() {
      let data = await fetch(`https://dummyjson.com/products/${idNum}`);
      let jsonData = await data.json();
      console.log(jsonData);
 }
 getProduct();
  return (
    <div className='flex'>
        <img src="" alt="" />
    </div>
  )
}

export default Product


