// import React from 'react'
// import { useState } from 'react';
// import { useEffect } from 'react';
// const ProductGrid = () => {
//   const[productData ,  setProductData] =  useState([]);

//     async function getData(){
//         let data = await fetch("https://dummyjson.com/products");
//         let jsonData = await data.json();
//         setProductData(jsonData.products);
//     }

//     useEffect(()=>{
//         getData();
//     } , [])

//   return (
//     <div>Products</div>
//   )

// }

// export default ProductGrid
import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCard';

const ProductGrid = () => {
  const [productdata, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  async function getData() {
    try {
      let limit = 16;
      let skip = (currentPage - 1) * limit;
      let data = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
      let jsonData = await data.json();
      console.log(jsonData);
      setProductData(jsonData.products);
      // setLoading(false);
    } catch (err) {
      console.log("err", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getData();
  }, [currentPage]);

  if (loading) {
    return (
      <div>Loading...</div>
    )
  }

  if (error) {
    return <p>API FAILING....</p>;
  }

  let checkedBtn = "join-item btn btn-primary";
  let uncheckedBtn = "join-item btn btn-square";


  return (
    <div>
      <div className="grid grid-cols-4 gap-4 pt-8 pl-8 pr-5 pb border-2 border-solid rounded-lg m-3">
        {productdata.map((pObj) => (
          <ProductCard data={pObj} />
        ))}



      </div>
      <div className='flex justify-center mb-4'>
        <div className="join mb-3">
          <input
            onClick={() => { setCurrentPage(1) }}
            className={currentPage == 1 ? checkedBtn : uncheckedBtn}
            type="radio"
            name="options"
            aria-label="1"
             />
          <input
            onClick={() => { setCurrentPage(2) }}
            className={currentPage == 2 ? checkedBtn : uncheckedBtn}
          type="radio"
          name="options"
            aria-label="2" />
          <input
            onClick={() => { setCurrentPage(3) }}
            className={currentPage == 3 ? checkedBtn : uncheckedBtn}
            type="radio"
            name="options"
            aria-label="3" />
          <input
            onClick={() => { setCurrentPage(4) }}
            className={currentPage == 4 ? checkedBtn : uncheckedBtn}
            type="radio"
            name="options"
            aria-label="4" />
        </div>
      </div>
    </div>

  );
};

export default ProductGrid;

// loading
// err
// (try catch finally)
// shimmer
// daisy UI
// Pagination UI