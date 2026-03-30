import { FiShoppingBag } from "react-icons/fi";
import { FaShoppingCart, FaMoon, FaSun } from "react-icons/fa";
import { Link } from "react-router-dom";

const NavBar = ({ dark, setDark,cart,setcart }) => {

  const data = [
    { name: <Link to={'/'}>Home</Link> },
    { name: <Link to={'/shop'}>Shop</Link> },
    { name: <Link to={'/products-all'}>Products</Link> },
    { name: <Link to={'/deal'}>Deals</Link> },
    { name: <Link to={'/about-us'}>About</Link> },
    { name: <Link to={'/contact-us'}>Contact</Link> }
  ];

  return (
    <>
   
    <header className="sticky max-w-[1400px] mx-auto shadow-md">

      {/* TOP BAR */}
      <div className="flex items-center justify-between bg-violet-600 dark:bg-gray-900 text-white p-4"
      
      >
       
        {/* LOGO */}
        <div className="flex items-center gap-2 text-2xl font-bold">
          <FiShoppingBag />
          <h2>ShopMe</h2>
        </div>

        {/* SEARCH */}
        <div className="w-[40%]">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 rounded-md text-black"
          />
        </div>

        {/* ICONS */}
        <div className="flex items-center gap-6">

          {/* CART */}
          <div className="relative group flex items-center cursor-pointer bg-gradient-to-r from-green-500 to-green-700 px-3 py-2 rounded-full overflow-hidden transition-all duration-300"
              onClick={()=>setcart(!cart)}
          >

            {/* TEXT */}
            <span className="whitespace-nowrap text-sm mr-2 max-w-0 overflow-hidden group-hover:max-w-[90px] transition-all duration-300">
              Order Now
            </span>

            {/* ICON */}
            <FaShoppingCart size={18} 
           
            />

          </div>

          {/* DARK MODE BUTTON */}
          <div
            onClick={() => setDark(!dark)}
            className="w-14 h-7 flex items-center bg-gray-300 rounded-full p-1 cursor-pointer"
          >

            <div
              className={`bg-white w-5 h-5 rounded-full shadow-md transform transition flex items-center justify-center
              ${dark ? "translate-x-7" : ""}`}
            >
              {dark ? <FaSun size={10} /> : <FaMoon size={10} />}
            </div>

          </div>

        </div>
      </div>

      {/* NAV LINKS */}
      <nav className="border-t bg-white dark:bg-black">

        <ul className="flex justify-center gap-10 py-3 font-medium">

          {data.map((item, i) => (
            <li
              key={i}
              className="cursor-pointer relative group text-black dark:text-white"
            >
              {item.name}

              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-violet-600 transition-all duration-300 group-hover:w-full"></span>

            </li>
          ))}

        </ul>

      </nav>

    </header>
    </>
  );
};

export default NavBar;