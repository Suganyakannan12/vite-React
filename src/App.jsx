import React from "react";
import Navbar from "./components/Navbar";
import Header from "./components/header";
import Product from "./components/Product";
import Footer from "./components/Footer";
import { AiOutlineApple } from "react-icons/ai";

function App() {
  return (
    <div className="font-sans bg-white text-gray-500">
      {/* Navbar */}
      
      <header className="flex justify-between items-center px-7 py-4 shadow-md sticky top-0 bg-gray-600 z-50">
        <h1 className="text-2xl font-bold"> <AiOutlineApple />Apple</h1>
        

        <nav className="space-x-6 text-gray-400">
          <a href="#" className="hover:text-black">Mac</a>
          <a href="#" className="hover:text-black">iPad</a>
          <a href="#" className="hover:text-black">iPhone</a>
          <a href="#" className="hover:text-black">Watch</a>
          <a href="#" className="hover:text-black">Support</a>
        </nav>
       
      </header>

      {/* Hero Section */}
      
      <section
      className="h-screen w-full bg-cover bg-center flex flex-col items-center justify-center text-white"
      style={{ backgroundImage: "url('/iphone17.jpg')" }}>
      <h1 className="text-5xl font-bold drop-shadow-lg">iPhone 17 Pro</h1>
      <p className="text-xl mt-4 drop-shadow-md">Titanium. So light, So Pro.</p>
     <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700"> Buy
           </button>
          <button className="text-blue-600 px-6 py-2 rounded-full border border-blue-600 hover:bg-blue-50"> Learn more
           </button>
      
    </section>

      {/* Product Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10">
        <div className="bg-gray-50 rounded-2xl p-10 text-center shadow hover:shadow-lg transition">
          <h3 className="text-3xl font-semibold mb-4">Air pots Pro 3</h3>
          <p className="text-gray-600 mb-4">
           The world’s best in-ear Active Noise Cancellation..
          </p>
          <img
            src="/iphoneairpot.jpg"
            alt="Air pots Pro 3"
            className="mx-auto rounded-lg"
          />
        </div>

        <div className="bg-gray-50 rounded-2xl p-10 text-center shadow hover:shadow-lg transition">
          <h3 className="text-3xl font-semibold mb-4">Apple Watch</h3>
          <p className="text-gray-600 mb-4">
            A healthy leap ahead. Track everything with style.
          </p>
          <img
            src="/watch.jpg"
            alt="Apple Watch"
            className="mx-auto w-64"
          />
        </div>
          <div className="bg-gray-50 rounded-2xl p-10 text-center shadow hover:shadow-lg transition">
          <h3 className="text-3xl font-semibold mb-4">iPhone Air</h3>
          <p className="text-gray-600 mb-4">
           16.6 cm (6.5″) display with ProMotion up to 120Hz. footnote 
          </p>
          <img
            src="/iphoneair.jpg"
            alt="Apple Watch"
            className="mx-auto w-64"
          />
        </div>
          <div className="bg-gray-50 rounded-2xl p-10 text-center shadow hover:shadow-lg transition">
          <h3 className="text-3xl font-semibold mb-4">iphone 17</h3>
          <p className="text-gray-600 mb-4">
           15.9 cm (6.3″) display with ProMotion up to 120Hz.
          </p>
          <img
            src="/iphonenew17.jpg"
            alt="Apple Watch"
            className="mx-auto w-64"
          />
        </div>
      </section>

      {/* Footer */}
      
      <footer className="bg-gray-100 text-gray-600 text-center py-6 mt-10">
        <p>© 2025 Apple Inc. All rights reserved.</p>
      </footer>
    </div>
    
  );
}

export default App;
