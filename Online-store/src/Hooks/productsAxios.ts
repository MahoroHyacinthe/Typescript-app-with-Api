import { useState,useEffect } from "react";
import axios,{ AxiosError } from "axios";
import { product } from "../types/types";

const API_URL ="https://dummyjson.com/products"

 export function useProducts(){

    const [Product,setProduct] = useState<product[]>([]);
    const [loading,setLoading] = useState<boolean>(false)
    const [error,setError] = useState<string | null>(null)

    //helper for Axios request
    const dataRequest = async <T>(promise: Promise<{ data: T }>): Promise<T>=>{
        setLoading(true)
        setError(null)
        try{
            const response =await promise
            return response.data
        }catch(error){
            const axiosError = error as AxiosError
            setError (axiosError.message||"An error occured");
            throw error;
        } finally{
            setLoading(false)
        }
    }

  
    // get all products


    const fetchProducts = async () =>{
        const data = await dataRequest<product[]>(axios.get(API_URL))
        setProduct(data)
    }

    //get single product

    const getProduct = async (id:number) =>{
        return await dataRequest<product>(axios.get(`${API_URL}/${id}`))
    }

    // create new user 

    return {
        error,
        Product,
        loading,
        fetchProducts,
        getProduct,
    }

 }