import React, { useEffect, useRef, useState } from "react";
//https://dummyjson.com/products/search?q=phone
const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [searchSuggestion, setSearchSuggestion] = useState([]);
  let timerRef = useRef(null);
  async function getData() {
    if (query.trim().length == 0) return;
    // console.log("search Api called for query   ", query);
    let data = await fetch(`https://dummyjson.com/products/search?q=${query}`);
    let jsonData = await data.json();
    setSearchSuggestion(jsonData.products);
  }
  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      getData();
    }, 400);
  }, [query]);

  return (
    <div className=" pl-4 outline-none border-none bg-white rounded-2xl h-3/4 w-4/8 z-20 text-black">

      <div className="z-20 h-3/4 w-6/8" >
        <input className="pl-2 pb-1 outline-none border-none bg-white rounded-xl text-black" value={query}
          onChange={(e) => {
            setQuery(e.target.value);
          }}
          type="text"
          placeholder="Search products..."
        />

        <div className="z-20 bg-white  ">
          {query.trim().length !== 0 &&
            searchSuggestion.map((pObj) => {
              return (
                <div >
                  <p >{pObj.title}</p>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};
export default SearchBar;