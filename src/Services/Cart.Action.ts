"use server";

import axios from "axios";
import { cartRespType } from "@/Types/Cart.Types";
import { getMyToken } from "@/utils/getMyToken";

export async function addTooProduct(
  productId: string
): Promise<cartRespType | null> {
  try {
    const token = await getMyToken();

    const res = await axios.post<cartRespType>(
      "https://ecommerce.routemisr.com/api/v2/cart",
      { productId },
      { headers: { token } }
    );

    console.log("res of cart actions", res);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError<cartRespType>(error)) {
      return error.response?.data ?? null;
    }
    return null;
  }
}


export async function getUserCart(){
  const token = await  getMyToken()

  const res = await fetch ("https://ecommerce.routemisr.com/api/v2/cart",{
    headers:{
  token:token as string
    }
  })

  const finalResp = await res.json()
  return finalResp

}

export async function deleteItemFromCart(
  productId: string
): Promise<cartRespType | null> {
  try {
    const token = await getMyToken();

    const res = await axios.delete<cartRespType>(
      `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
      { headers: { token } }
    );

    console.log("res of delete cart item", res);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError<cartRespType>(error)) {
      return error.response?.data ?? null;
    }
    return null;
  }
}

export async function updateProductToCart(
  id: string,
  count: number
): Promise<cartRespType | null> {
  try {
    const token = await getMyToken();

    const res = await axios.put<cartRespType>(
      `https://ecommerce.routemisr.com/api/v2/cart/${id}`,
      { count },
      { headers: { token } }
    );

    console.log("res of cart actions", res);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError<cartRespType>(error)) {
      return error.response?.data ?? null;
    }
    return null;
  }
}


export async function clearUserCart(): Promise<cartRespType | null> {
  try {
    const token = await getMyToken();

    const res = await axios.delete<cartRespType>(
      "https://ecommerce.routemisr.com/api/v2/cart",
      { headers: { token } }
    );

    console.log("res of clear cart", res);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError<cartRespType>(error)) {
      return error.response?.data ?? null;
    }
    return null;
  }
}