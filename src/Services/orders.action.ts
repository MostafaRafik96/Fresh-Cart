"use server"
import axios from "axios";
import { getMyToken } from "@/utils/getMyToken";
import { IOrder, orderRespType, orderType, shippingAddressTypes } from "@/Types/Order.types";



export async function createCashOrder(
  cartId: string,
  shippingAddress: shippingAddressTypes
): Promise<orderRespType | null> {
  try {
    const token = await getMyToken();

    const res = await axios.post<orderRespType>(`https://ecommerce.routemisr.com/api/v2/orders/${cartId}`,
      { shippingAddress },
      { headers: { token } }
    );

    console.log("res of create order", res);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError<orderRespType>(error)) {
      return error.response?.data ?? null;
    }
    return null;
  }
}

export async function createVisaOrder(
  cartId: string,
  orderData: shippingAddressTypes
): Promise<orderRespType | null> {
  try {
    const token = await getMyToken();

    const res = await axios.post<orderRespType>(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
      orderData,
      {
        headers: { token },
        params: { url: "http://localhost:3000" },
      }
    );

    console.log("res of visa order", res.data);
    return res.data;
  } catch (error) {
    if (axios.isAxiosError<orderRespType>(error)) {
      return error.response?.data ?? null;
    }
    return null;
  }
}



export async function getUserOrders(userId: string): Promise<IOrder[]> {
  try {
    const token = await getMyToken();

    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
      {
        method: "GET",
        headers: {
          token: token as string,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    if (!res.ok) {
      console.log("getUserOrders failed", res.status);
      return [];
    }

    const data: IOrder[] = await res.json();
    console.log("user orders response", data);

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.log("getUserOrders error", error);
    return [];
  }
}

