import React from 'react';
import CartIcon from './CartIcon';
import SearchBar from './SearchBar';
import { ThemeContext } from '../Store/ThemeProvider';
import { useContext } from 'react';
const Navbar = ({ hideSearchBar = false }) => {
  // const data = useContext(ThemeContext);
  // console.log(data);
  const { theme, setTheme } = useContext(ThemeContext);

  const light =
    "h-12 w-screen border-2 border-blue-300 bg-blue-400 flex items-center justify-around";
  const dark =
    "h-12 w-screen border-2 border-black bg-black flex items-center justify-around";
  return (
     <div className={theme == "light" ? light : dark}>
      <div className=" flex justify-center text-white  font-medium">Shopsy</div>
      {!hideSearchBar && <SearchBar />}
      <div className="flex gap-6 justify-between">
        <div
          onClick={() => {
            theme == "light" ? setTheme("dark") : setTheme("light");
          }}
        >
          <input
            type="checkbox"
            checked={theme == "light" ? "checked" : ""}
            className="toggle border-indigo-600 bg-indigo-500 checked:border-orange-500 checked:bg-orange-400 checked:text-orange-800"
          />
        </div>
        <div className="flex  text-white  font-medium">Login</div>
        <div className="flex justify-center text-white  font-medium"> More</div>
        <CartIcon />
      </div>
    </div>
  );
};

export default Navbar;