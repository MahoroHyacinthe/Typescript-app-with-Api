import axios from "axios";

const Api = axios.create({
    baseURL: 'https://dummyjson.com/products',
    timeout:10000,
})
export default Api