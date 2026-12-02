"use client"
import { addTooProduct } from '@/Services/Cart.Action'
import React, { useContext } from 'react'
import { LuPlus } from 'react-icons/lu'
import { toast } from 'react-toastify'
import { cartContext } from '../_Context/CartContextProvider'


export default function AddToCartBtn({productID}:{productID:string}) {
 const {setNumberOfCartItems,setTotalCartPrice,setCartProducts}=   useContext(cartContext)



    async function addToCart(){

     const res= await   addTooProduct(productID)
        console.log("ressdfs",res)
        if (res?.status=="success"){
          toast.success(res?.message)
          setNumberOfCartItems(res.numOfCartItems)
         setCartProducts(res.data.products)
         setTotalCartPrice(res.data.totalCartPrice)

        }
        else{
          toast.error(res?.message)
        }

    }
  return (
    <>
 <button
 onClick={addToCart}
    type="button"
    aria-label={`Add  to cart`}
    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#16A34A] text-2xl font-semibold text-white"
  >
    <LuPlus />
  </button>


    </>
  )
}
