"use server"
import { IAddressesResponse, IWishlistResponse } from "@/Types/Wishlist.Types";
import { getMyToken } from "@/utils/getMyToken";

export async function getWishlist(): Promise<IWishlistResponse | null> {
  try {
    const token = await getMyToken();

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      method: "GET",
      headers: { token: token as string, "Content-Type": "application/json" },
      cache: "no-store",
    });

    const data: IWishlistResponse = await res.json();
    console.log("wishlist response", data);
    return data;
  } catch (error) {
    console.log("getWishlist error", error);
    return null;
  }
}

export async function addToWishlist(productId: string): Promise<IWishlistResponse | null> {
  try {
    const token = await getMyToken();

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
      method: "POST",
      headers: { token: token as string, "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });

    return (await res.json()) as IWishlistResponse;
  } catch (error) {
    console.log("addToWishlist error", error);
    return null;
  }
}

export async function removeFromWishlist(
  productId: string
): Promise<IWishlistResponse | null> {
  try {
    const token = await getMyToken();

    const res = await fetch(`"https://ecommerce.routemisr.com/api/v1/wishlist"/${productId}`, {
      method: "DELETE",
      headers: { token: token as string, "Content-Type": "application/json" },
    });

    return (await res.json()) as IWishlistResponse;
  } catch (error) {
    console.log("removeFromWishlist error", error);
    return null;
  }
}

export async function getUserAddresses(): Promise<IAddressesResponse | null> {
  try {
    const token = await getMyToken();

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/addresses", {
      method: "GET",
      headers: { token: token as string, "Content-Type": "application/json" },
      cache: "no-store",
    });

    return (await res.json()) as IAddressesResponse;
  } catch (error) {
    console.log("getUserAddresses error", error);
    return null;
  }
}