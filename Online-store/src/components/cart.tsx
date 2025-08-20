import useCart from "../Hooks/carts";
import { useEffect} from "react";
import type { Cart } from "../types/types";


export interface props{
    cart:Cart
    onClose:()=>void
    refreshKey:number
}

const SingleCart:React.FC<props> =({...props})=>{

    const {error,loading,fetchCart} =useCart()

    useEffect(()=>{
        fetchCart(props.cart.id)
    },[props.refreshKey])

    if(loading)return <div>loading cart</div>
    if(error)return <div>{error}</div>    

    return (

    <div>
        {props.cart.totalProducts}
        <div>
            {props.cart.total}
        </div>
        <button onClick={props.onClose}>
            close cart
        </button>
    </div>
    )
}
export default SingleCart