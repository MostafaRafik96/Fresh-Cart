"use client";
import { cartRespType } from "@/Types/Cart.Types";
import { createContext, ReactNode, useState } from "react";

type CartContextType = {
  numberOfCartItems: number;
  setNumberOfCartItems: (count: number) => void;
};

export const cartContext = createContext<CartContextType>({
  numberOfCartItems: 0,
  setNumberOfCartItems: () => {},
});

export default function CartContextProvider({children,userCart,}: {children: ReactNode;userCart: cartRespType;
}) {
  const [numberOfCartItems, setNumberOfCartItems] = useState(userCart?.numOfCartItems);

  return (
    <cartContext.Provider value={{ numberOfCartItems, setNumberOfCartItems }}>
      {children}
    </cartContext.Provider>
  );
}