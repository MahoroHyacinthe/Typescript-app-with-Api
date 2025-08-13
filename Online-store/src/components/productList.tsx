import React, { useState } from "react";
import Api from "../app api/api";
import type { product } from "../types/types";


interface props{
    onSelectProduct:(id:number|null)=>void;
    refreshKey: number;
}

const productList:React.FC<props>=({ onSelectProduct, refreshKey })=>{
    const [products,setProducts] = usestate<product[]>([]);
    const [loading,isLoading] = useState(false)
    const [error,setError] =useState< string | null>(null);

    

}