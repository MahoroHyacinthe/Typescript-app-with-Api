import React from "react";
import type { Product } from "../types/types";

const removeItem=()=>{
   console.log("Im clicked")

}


interface Props {
  product: Product;
  onClose: () => void;
  remove:()=>void
}

const SingleProduct: React.FC<Props> = ({ product, onClose, remove }) => {
  return (
    <div className="fixed inset-0 backdrop-blur-sm flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-5 w-full max-w-md">
        <h2 className="text-xl font-bold mb-2">{product.name}</h2>
        <img
          src={product.thumbnail}
          alt={product.name}
          className="w-full h-48 object-cover rounded-xl mb-3"
        />
        <p className="text-gray-600">{product.category}</p>
        <p className="font-semibold mt-2">${product.cost}</p>
        <p className="text-sm mt-1">
          Stock:{" "}
          <span className={product.stock > 0 ? "text-green-500" : "text-red-500"}>
            {product.stock}
          </span>
        </p>
        <p className="text-sm mt-1">Rating: {product.rating}</p>

        <div className="flex justify-between">

          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Close
          </button>
          <button
            onÇlick={remove}
            className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            edit
          </button>

        </div>

      </div>
    </div>
  );
};

export default SingleProduct;
