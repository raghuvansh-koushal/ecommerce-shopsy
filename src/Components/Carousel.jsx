import React from 'react'
import image1 from '../Assets/image1.webp';
import image2 from '../Assets/image2.webp';
import image3 from '../Assets/image3.webp';
import image4 from '../Assets/image4.webp';
import ChevronRight from './Icons/ChevronRight';
import ChevronLeft from './Icons/ChevronLeft';
import { useState } from 'react';
import { useEffect } from 'react';
import { useRef } from 'react';
import { useNavigate } from "react-router-dom";

let images = [
  { image: image1, url: "beauty" },
  { image: image2, url: "fragrances" },
  { image: image3, url: "furniture" },
  { image: image4, url: "groceries" },
];

const Carousel = () => {
  const naviagtion = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);

  function handleLeft(e) {
    e.stopPropagation();
    setActiveIndex((activeIndex - 1 + images.length) % images.length);
  }

  function handleRight() {
    e.stopPropagation();
    setActiveIndex((activeIndex + 1) % images.length);
  }

  const timerRef = useRef(null);


  function clearTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  }

  function addTimer() {
    timerRef.current = setInterval(() => {
      console.log("Timer");
      setActiveIndex((prev) => {
        return (prev + 1) % images.length;
      });
    }, 1000);
  }

  function handleClick() {
    naviagtion(`/category/${images[activeIndex].url}`);
  }

  useEffect(() => {
    clearTimer();
    addTimer();
    return clearTimer;
  }, []);

  function handleMouseEnter() {
    clearTimer();
  }
  function handleMouseLeave() {
    clearTimer();
    addTimer();
  }
  return (
    <div className='h-[45vh] w-screen relative'
      onClick={handleClick} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      <div
        onClick={(e) => {
          handleLeft(e);
        }}
        className='h-10 w-10 bg-white absolute left-0 flex justify-center items-center top-[20vh]'>
        <ChevronLeft />
      </div>
      <div onClick={(e) => {
        handleRight(e);
      }}
        className='h-10 w-10 bg-white absolute right-0 flex justify-center items-center top-[20vh]'>
        <ChevronRight />
      </div>
      <div className="h-full w-full">
        <img className="h-full w-full" src={images[activeIndex].image} alt="" />
      </div>
    </div>
  )
}

export default Carousel


//  ai-1+i.length % i.length
// ai+1 %i.length