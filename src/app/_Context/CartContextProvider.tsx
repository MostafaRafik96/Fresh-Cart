"use client";
import { CartItemType, cartRespType } from "@/Types/Cart.Types";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";

type CartContextType = {
  cartId: string;
  setCartId: Dispatch<SetStateAction<string>>;
  numberOfCartItems: number;
  setNumberOfCartItems: Dispatch<SetStateAction<number>>;
  totalCartPrice: number;
  setTotalCartPrice: Dispatch<SetStateAction<number>>;
  cartProducts: CartItemType[];
  setCartProducts: Dispatch<SetStateAction<CartItemType[]>>;
};

export const cartContext = createContext<CartContextType>({
  cartId: "",
  setCartId: () => {},
  numberOfCartItems: 0,
  setNumberOfCartItems: () => {},
  totalCartPrice: 0,
  setTotalCartPrice: () => {},
  cartProducts: [],
  setCartProducts: () => {},
});

export default function CartContextProvider({
  children,
  userCart,
}: {
  children: ReactNode;
  userCart: cartRespType;
}) {
  const [cartId, setCartId] = useState<string>(userCart?.cartId ?? "");
  const [numberOfCartItems, setNumberOfCartItems] = useState<number>(
    userCart?.numOfCartItems ?? 0
  );
  const [totalCartPrice, setTotalCartPrice] = useState<number>(
    userCart?.data?.totalCartPrice ?? 0
  );
  const [cartProducts, setCartProducts] = useState<CartItemType[]>(
    userCart?.data?.products ?? []
  );

  return (
    <cartContext.Provider
      value={{
        cartId,
        setCartId,
        numberOfCartItems,
        setNumberOfCartItems,
        totalCartPrice,
        setTotalCartPrice,
        cartProducts,
        setCartProducts,
      }}
    >
      {children}
    </cartContext.Provider>
  );
}