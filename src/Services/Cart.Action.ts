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