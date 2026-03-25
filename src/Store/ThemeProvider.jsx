import React from 'react'
import { createContext } from 'react'
import { useState } from 'react';
export const ThemeContext = createContext();


const ThemeProvider = ({children}) => {
    const [theme , setTheme] = useState("Light");
    const data = {theme , setTheme};
    console.log(data);
    
  return (
    <ThemeContext.Provider value={data}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider;