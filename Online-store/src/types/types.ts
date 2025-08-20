export interface Product {
    id: number;            
    title: string;         
    price: number;            
    category: string;       
    stock: number;          
    thumbnail: string;       
    rating: number;          
    description: string;     
    brand: string;           
    discountPercentage: number;
}
export type Newproduct = Omit<Product,"id"> 

export interface Cart{
  id:number,
  products: [
    {
      id:number,
      title:string,
      price:number,
      quantity:number,
      total: number,
      discountPercentage:number,
      discountedPrice: number,
      thumbnail:string
    }],
        total:number,
        discountedTotal:number,
        userId:number,
        totalProducts: number,
        totalQuantity:number
}