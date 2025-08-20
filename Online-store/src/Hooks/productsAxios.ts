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
        const data = await dataRequest<{ products: Product[]}>(axios.get(API_URL))
        const filteredprods:Product[]=data.products.map(p=>({
            id: p.id,
            title: p.title,
            price: p.price,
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
        const data = await dataRequest<Product>(axios.get(`${API_URL}/${id}`))
        
        return {

            id: data.id,
            title:data.title,
            price:data.price,
            category: data.category,
            stock: data.stock,
            thumbnail: data.thumbnail,
            rating: data.rating,
            description: data.description,
            brand: data.brand,
            discountPercentage: data.discountPercentage
        }
    }

    // remove product 

    const deleteProduct = async (id:number)=>{
          await dataRequest(axios.delete(`${API_URL}/${id}`))
          setProducts(prev=>prev.filter(product=>product.id !== id))
    }

    return {
        error,
        products,
        loading,
        fetchProducts,
        getProduct,
        deleteProduct
    }
 }