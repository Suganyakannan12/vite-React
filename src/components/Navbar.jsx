import React from "react";

const Navbar = () => {
    return(
        <>
        <div>
            <div className="font-sans bg-white text-gray-700">
        <header className="flex justify-between items-center px-7 py-4 shadow-md sticky top-0 bg-black z-50">
        <h1 className="text-2xl font-bold"> "Apple"</h1>
        <nav className="space-x-6 text-gray-400">
          <a href="#" className="hover:text-black">Mac</a>
          <a href="#" className="hover:text-black">iPad</a>
          <a href="#" className="hover:text-black">iPhone</a>
          <a href="#" className="hover:text-black">Watch</a>
          <a href="#" className="hover:text-black">Support</a>
        </nav>
       
      </header>
      </div>
      </div>
      </>
    )
}
export default Navbar;