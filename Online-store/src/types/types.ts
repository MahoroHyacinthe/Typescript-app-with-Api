export interface Product {
    id: number;            
    name: string;         
    cost: number;            
    category: string;       
    stock: number;          
    thumbnail: string;       
    rating: number;          
    description: string;     
    brand: string;           
    discountPercentage: number;
}
export type Newproduct = Omit<Product,"id"> 