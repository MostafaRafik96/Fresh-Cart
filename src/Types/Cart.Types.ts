import { productType } from '@/Types/Products.Types';



export interface cartRespType{
    status:string,
    message:string,
    numOfCartItems:number,
    cartId:string,
    data:{
        totalCartPrice:number,
        products:CartItemType[]
    }

}
export  interface cartRespData{
    id:string,
    products:CartItemType[],
    totalCartPrice:number
    createdAt:string,
    updatedAt:string
}

export interface CartItemType {
  _id?: string;
  count: number;
  price: number;
  product: productType;
}

