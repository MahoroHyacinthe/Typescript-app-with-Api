import React, { useEffect } from "react";
import type { Product } from "../types/types";
import { useProducts } from "../Hooks/productsAxios";

interface Props {
  onSelectProduct: (Product:Product) => void;
  refreshKey: number;
}

const ProductList: React.FC<Props> = ({ onSelectProduct, refreshKey }) => {
  const { products, loading, error, fetchProducts } = useProducts();

  useEffect(() => {
    fetchProducts();
  }, [refreshKey]);

  if (loading) return <div className="text-center p-4">Loading products...</div>;
  if (error) return <div className="text-red-500 text-center p-4">{error}</div>;
  

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
      {products.map((product: Product) => (
        <div
          key={product.id}
          className="bg-white rounded-2xl shadow p-4 cursor-pointer hover:shadow-lg transition"
          onClick={() => onSelectProduct(product)}
        >
          <img
            src={product.thumbnail}
            alt={product.name}
            className="w-full h-40 object-cover rounded-xl mb-2"
          />
          <h2 className="text-lg font-bold">{product.name}</h2>
          <p className="text-sm text-gray-500">{product.category}</p>
          <p className="font-semibold mt-1">${product.cost}</p>
          <p className="text-sm mt-1">
            Stock:<span className={product.stock > 0 ? "text-green-500" : "text-red-500"}>{product.stock}</span>
          </p>
          <p className="text-sm mt-1">Rating: {product.rating}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList
