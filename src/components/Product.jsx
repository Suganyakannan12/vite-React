import React from "react";

const Product = () => {
    return(
        <div>
            {/* Product Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 p-10">
        <div className="bg-gray-50 rounded-2xl p-10 text-center shadow hover:shadow-lg transition">
          <h3 className="text-3xl font-semibold mb-4">MacBook Air</h3>
          <p className="text-gray-600 mb-4">
            Supercharged by M2 chip. Thin, light, and powerful.
          </p>
          <img
            src="https://www.apple.com/v/macbook-air-13-and-15-m2/a/images/overview/hero/hero_static__d1tfa5zby7yq_large.jpg"
            alt="MacBook Air"
            className="mx-auto rounded-lg"
          />
        </div>

        <div className="bg-gray-50 rounded-2xl p-10 text-center shadow hover:shadow-lg transition">
          <h3 className="text-3xl font-semibold mb-4">Apple Watch</h3>
          <p className="text-gray-600 mb-4">
            A healthy leap ahead. Track everything with style.
          </p>
          <img
            src="https://www.apple.com/v/apple-watch-series-9/a/images/meta/apple-watch-series-9__b3u85rm9zqaa_og.png"
            alt="Apple Watch"
            className="mx-auto w-64"
          />
        </div>
      </section>

        </div>
    )
}
export default Product;