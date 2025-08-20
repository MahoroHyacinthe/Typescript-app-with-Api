import Header from './components/Header';
import ProductList from './components/productList';
import { useEffect, useState} from 'react';
import SingleProduct from './components/SingleProduct';
import type{ Product } from './types/types';
import { useProducts } from './Hooks/productsAxios';
import SingleCart from './components/cart';
import useCart from './Hooks/carts';
function App() {

  const [selectedProduct, setSelectedProduct] = useState< Product | null>(null);
  const {fetchProducts,deleteProduct} = useProducts()
  const [selectedCardId,setSelectedCartId] =useState<number|null>(null)
  const [refreshCartKey,setRefreshCartKey] =useState(0)

  const {cart,fetchCart} =useCart()

  const HandleOpenCart = (id:number) =>{
    setSelectedCartId(id)
    fetchCart(id)  
  }

  const HandleCloseCart = ()=>{
    setSelectedCartId(null)
  }

const Handleremove=()=>{
 if (selectedProduct){
  deleteProduct(selectedProduct.id)
  setSelectedProduct(null)
 }
}

useEffect(()=>{
  fetchProducts()
},[])

  return (    
    <div className="h-full text-black bg-gray-200">
      <Header/>
      <ProductList
        onSelectProduct={(product)=>setSelectedProduct(product)}
        refreshKey={0}
      />

      {selectedProduct && (
        <SingleProduct
          remove={Handleremove}
          product={selectedProduct}
          onClose={()=> setSelectedProduct(null)}
          openCart={HandleOpenCart}
        />
      )}

      { cart && selectedCardId &&
        (<SingleCart
            cart={cart}
            refreshKey={refreshCartKey}
            onClose={HandleCloseCart}         
        />)
      }
    </div>
  );
}

export default App;
