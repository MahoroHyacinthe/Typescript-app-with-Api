import { useState, } from "react";
import axios,{ AxiosError } from "axios";
import type { Product } from "../types/types";

const API_URL ="https://dummyjson.com/products"

 export function useProducts(){

    const [products,setProducts] = useState<Product[]>([]);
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
        const data = await dataRequest<{ products: any[]}>(axios.get(API_URL))
        const filteredprods:Product[]=data.products.map(p=>({
            id: p.id,
            name: p.title,
            cost: p.price,
            category: p.category,
            stock: p.stock,
            thumbnail: p.thumbnail,
            rating: p.rating,
            description: p.description,
            brand: p.brand,
            discountPercentage: p.discountPercentage
        }))
 
        setProducts(filteredprods)
    }

    //get single products

    const getProduct = async (id:number): Promise<Product> =>{
        const data = await dataRequest<any>(axios.get(`${API_URL}/${id}`))
        
        return {

            id: data.id,
            name: data.title,
            cost: data.price,
            category: data.category,
            stock: data.stock,
            thumbnail: data.thumbnail,
            rating: data.rating,
            description: data.description,
            brand: data.brand,
            discountPercentage: data.discountPercentage
        }
    }

    // cr

    return {
        error,
        products,
        loading,
        fetchProducts,
        getProduct,
    }
 }