import React from "react";

const Header = () => {
    return(
        <div> {/* Hero Section */}
      <section className="text-center py-20 bg-gray-100">
        <h2 className="text-5xl font-bold mb-4">iPhone 17 Pro</h2>
        <p className="text-xl text-gray-600 mb-6">
          Titanium. So strong. So light. So Pro.
        </p>
        <div className="space-x-4">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700">
            Buy
          </button>
          <button className="text-blue-600 px-6 py-2 rounded-full border border-blue-600 hover:bg-blue-50">
            Learn more
          </button>
        </div>
        <img
          src=""
          alt="iPhone 17 Pro"
          className="mx-auto mt-10 w-1/2"
        />
      </section>
</div>

    )
}
export default Header;

 