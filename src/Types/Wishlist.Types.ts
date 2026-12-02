export interface IWishlistCategory {
  _id: string;
  name: string;
  slug?: string;
  image?: string;
}

export interface IWishlistProduct {
  _id?: string;
  id: string;
  title: string;
  description?: string;
  imageCover: string;
  price: number;
  priceAfterDiscount?: number;
  quantity: number;
  ratingsAverage?: number;
  category?: IWishlistCategory;
}

export interface IWishlistResponse {
  status: string;
  message?: string;
  count?: number;
  data: IWishlistProduct[];
}

export interface IAddress {
  _id: string;
  name: string;
  details: string;
  phone: string;
  city: string;
}

export interface IAddressesResponse {
  status: string;
  message?: string;
  data: IAddress[];
}