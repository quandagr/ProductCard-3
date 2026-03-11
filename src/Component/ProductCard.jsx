import React from "react";

export const ProductCard = () => {
  return (
    <div>
      <h1 className="font-bold text-4xl ">The Simple Shop</h1>
      <div className="container flex flex-row  bg-purple-100 border-">
        <div className="grid-cols-1 md:grid-cols-3 gap-1 p-4">
        <div className="card " style={{ width: "30rem" }}>
          <div className="card-body bg-purple-800 m-2 p-4 rounded-md shadow-2xl shadow-gray-600">
            <img src="/hellokitty.avif" alt="Hello Kitty" className="h-100 w-100 rounded-lg" />
            <h5 className="card-title ">"Hello Kitty"</h5>
            <p className="card-description ">
              Enjoy this stuff of Hello Kitty. She is cuddlable and fun to sleep with.
            </p>
            <p>Price 15.00</p>
            <button className="bg-mauve-500 rounded-md p-2 m-4 shadow-gray-700 shadow-lg text-white">Add to Cart </button>
          </div>
        </div>
        
        <div className="card" style={{ width: "30rem" }}>
          <div className="card-body bg-purple-800 m-2 p-4 rounded-md shadow-2xl shadow-gray-600">
            <img src="/stitch.webp" alt="Stitch"className="h-100 w-100 rounded-lg"/>
            <h5 className="card-title">"Stitch"</h5>
            <p className="card-description">
              Enjoy this stuff of stitch. He is cuddlable and fun to sleep with.
            </p>
            <p>Price 15.00</p>
            <button className="bg-mauve-500 rounded-md p-2 m-4 shadow-gray-700 shadow-lg text-white">Add to Cart </button>
          </div>
        </div>
        <div className="card" style={{ width: "30rem" }}>
          <div className="card-body bg-purple-800 m-2 p-4 rounded-md shadow-2xl shadow-gray-600">
            <img src="/hellokitt.webp" alt="Hello Kitty" className="h-100 w-100 rounded-lg" />
            <h5 className="card-title">"Hello Kitty"</h5>
            <p className="card-description">
              Enjoy this stuff of Hello Kitty. She is cuddlable and fun to sleep with.
            </p>
            <p>Price 15.00</p>
            <button className="bg-mauve-500 rounded-md p-2 m-4 shadow-gray-700 shadow-lg text-white">Add to Cart </button>
          </div>
        </div>
         <div className="card" style={{ width: "30rem" }}>
          <div className="card-body bg-purple-800 m-2 p-4 rounded-md shadow-2xl shadow-gray-600">
            <img src="/poohbear.avif" alt="Winnie the Pooh" className="h-100 w-100 rounded-lg" />
            <h5 className="card-title">"Winnie the Pooh"</h5>
            <p className="card-description">
              Enjoy this stuff of Pooh Bear. He is cuddlable and fun to sleep with.
            </p>
            <p>Price 15.00</p>
            <button className="bg-mauve-500 rounded-md p-2 m-4 shadow-gray-700 shadow-lg text-white">Add to Cart </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
};
