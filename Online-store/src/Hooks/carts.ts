import axios, { AxiosError } from "axios"
import { useState } from "react"
import type { Cart } from "../types/types"


const cartApi = "https://dummyjson.com/carts"

const useCart = () =>{
    const [cart, setCart] =useState<Cart>()
    const [loading,setLoading]=useState<boolean>(false)
    const [error,setError] = useState<string|null>(null)

// axios helper 



const cartRequest = async<T>(promise:Promise<{data:T}>):Promise<T>=>{
  setLoading(true)
  setError(null)
  try{
    const cartResponse = await promise
    return cartResponse.data
  }catch(error){
    const err = error as AxiosError
    setError(err.message||"unable to access cart")
    throw error
  }finally{
    setLoading(false)
  }
}


    const fetchCart = async(id:number):Promise<Cart>=>{
    const data = await cartRequest<Cart>(axios.get(`${cartApi}/${id}`))
    setCart(data)
    return data
}


    const addToCart = async(userId:number ,productId:number, quantity:number )=>{
      const data = await cartRequest<Cart>(axios.post(`${cartApi}/add`,{
          userId,
          products:[{    
                  id:productId,
                  quantity: quantity,
                }
          ],
      }))
      setCart(data)
      return data
    }



      return {
        error,
        cart,
        loading,
        fetchCart,
        addToCart,
      }
}
export default useCart