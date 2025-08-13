export interface product {
    id:number;
    name:string;
    cost:number
}

export type newproduct = Omit<product,"id"> 