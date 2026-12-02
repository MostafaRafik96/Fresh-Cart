export interface shippingAddressTypes{
    shippingAddress:{
        postalCode:string,
        city:string,
        phone:string,
        details:string
    }
}

export interface orderRespType {
  status?: string;
  message?: string;
  data?: unknown;
  session?:any
}


export interface orderItemType {
  count: number;
  price: number;
  product: {
    _id?: string;
    id?: string;
    title: string;
    imageCover: string;
  };
}

export interface orderType {
  _id: string;
  createdAt: string;
  totalOrderPrice: number;
  shippingPrice?: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  cartItems: orderItemType[];
  shippingAddress: {
    city: string;
    details: string;
    phone: string;
    postalCode?: string;
  };
}



export interface IShippingAddress {
  details: string;
  phone: string;
  city: string;
  postalCode?: string;
}

export interface IProduct {
  _id: string;
  id?: string;
  title: string;
  imageCover: string;
}

export interface ICartItem {
  count: number;
  price: number;
  product: IProduct;
  _id?: string;
}

export interface IOrder {
  _id: string;
  id?: number;
  user: string;
  cartItems: ICartItem[];
  shippingAddress: IShippingAddress;
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: "cash" | "card";
  isPaid: boolean;
  isDelivered: boolean;
  createdAt: string;
  updatedAt: string;
}