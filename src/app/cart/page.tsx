"use client";
import Image from "next/image";
import Link from "next/link";
import {
  FaShoppingCart,
  FaLock,
  FaTag,
  FaTruck,
  FaShieldAlt,
  FaTrashAlt,
  FaMinus,
  FaPlus,
  FaCheckCircle,
  FaArrowLeft,
  FaHome,
} from "react-icons/fa";
import { useContext } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cartContext } from "../_Context/CartContextProvider";
import { clearUserCart, deleteItemFromCart, updateProductToCart } from "@/Services/Cart.Action";
import { toast } from "react-toastify";

export default function CartPage() {
  const { numberOfCartItems, totalCartPrice, cartProducts ,setCartProducts,setTotalCartPrice,setNumberOfCartItems} = useContext(cartContext);


 async function handelDeleteItem(id: string) {
  const res = await deleteItemFromCart(id);
  console.log("ress", res);

  if (res?.status === "success" && res.data) {
    setCartProducts(res.data.products);
    setTotalCartPrice(res.data.totalCartPrice);
    setNumberOfCartItems(res.numOfCartItems);
    toast.success(res.message ?? "Item removed");
  } else {
    toast.error(res?.message ?? "Could not remove the item");
  }
}

async function handelUpdate(id: string, count: number) {


  const res = await updateProductToCart(id, count);
  console.log("resss", res);

  if (res?.status === "success" && res.data) {
    setCartProducts(res.data.products);
    setTotalCartPrice(res.data.totalCartPrice);
    setNumberOfCartItems(res.numOfCartItems);
    toast.success(res.message ?? "Cart updated");
  } else {
    toast.error(res?.message ?? "Could not update the quantity");
  }
}


async function handelClearItemCart() {
  const res = await clearUserCart();
  console.log("res from clearusercart", res);

  if (res?.status === "success" || res?.message === "success") {
    setCartProducts([]);
    setTotalCartPrice(0);
    setNumberOfCartItems(0);
    toast.success("Cart cleared");
  } else {
    toast.error(res?.message ?? "Could not clear the cart");
  }
}



  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-gray-500">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-green-600">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-800" aria-current="page">
              Shopping Cart
            </li>
          </ol>
        </nav>

        {/* Heading */}
        <div className="mb-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600 text-white">
              <FaShoppingCart />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
          </div>
          <p className="mt-1 text-sm text-gray-600">
            You have{" "}
            <span className="font-semibold text-green-600">{numberOfCartItems} items</span> in
            your cart
          </p>
        </div>

        {cartProducts.length === 0 ? (
          <Card className="p-10 text-center">
            <p className="mb-4 text-gray-600">Your cart is empty.</p>
            <Button  className="mx-auto bg-green-600 hover:bg-green-700">
              <Link href="/products">Start shopping</Link>
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Items */}
            <section className="space-y-4 lg:col-span-2">
{cartProducts.map((item, index) => {
  const product = item.product;

  if (!product) {
    return (
      <Card key={`empty-${index}`} className="flex items-center justify-center p-6 text-center shadow-sm">
        <p className="text-sm text-gray-500">
          No product data for this item. It may have been removed or failed to load.
        </p>
      </Card>
    );
  }

  return (
    <Card key={item._id ?? `${product.id}-${index}`} className="flex-row gap-4 p-4 shadow-sm">
      {/* Image */}
      <Link
        href={`/products/${product.id}`}
        className="relative h-28 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-50"
      >
        {product.imageCover ? (
          <Image
            src={product.imageCover}
            alt={product.title ?? "Product image"}
            fill
            sizes="96px"
            className="object-contain p-2"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[10px] text-gray-400">
            No image
          </div>
        )}
        <Badge className="absolute bottom-1 left-1 gap-1 bg-green-50 text-[10px] text-green-700 hover:bg-green-50">
          <FaCheckCircle className="text-[8px]" /> In Stock
        </Badge>
      </Link>

      {/* Details */}
      <div className="flex flex-1 flex-col justify-between gap-3">
        <div>
          <Link
            href={`/products/${product.id}`}
            className="font-semibold text-gray-900 hover:text-green-600"
          >
            {product.title || "Untitled product"}
          </Link>

          <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
            {product.category ? (
              <Link href={`/categories/${product.category._id}`}>
                <Badge variant="secondary" className="bg-green-50 text-green-700 hover:bg-green-100">
                  {product.category.name}
                </Badge>
              </Link>
            ) : (
              <span>No category</span>
            )}
          </div>

          <p className="mt-2 text-sm font-semibold text-green-600">
            {item.price ?? 0} EGP{" "}
            <span className="text-xs font-normal text-gray-500">per unit</span>
          </p>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-7 w-7"
          onClick={()=>handelUpdate(item.product.id,item.count-1)}
          >
            <FaMinus className="text-[10px]" />
          </Button>
          <span className="w-8 text-center text-sm font-medium">{item.count ?? 0}</span>
          <Button size="icon" className="h-7 w-7 bg-green-600 hover:bg-green-700"
          onClick={()=>handelUpdate(item.product.id,item.count+1)}
          >
            <FaPlus className="text-[10px]" />
          </Button>
        </div>
      </div>

      {/* Line total + remove */}
      <div className="flex flex-col items-end justify-between">
        <Button
        onClick={()=> handelDeleteItem(item.product.id)}
          variant="outline"
          size="icon"
          aria-label={`Remove ${product.title ?? "item"}`}
          className="h-8 w-8 border-red-100 bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600"
        >
          <FaTrashAlt className="text-xs" />
        </Button>
        <div className="text-right">
          <p className="text-xs text-gray-500">Total</p>
          <p className="text-base font-bold text-gray-900">
            {(item.price ?? 0) * (item.count ?? 0)}{" "}
            <span className="text-xs font-normal text-gray-500">EGP   </span>
          </p>
        </div>
      </div>
    </Card>
  );
})}

              <Separator />

              {/* Footer actions */}
              <div className="flex items-center justify-between text-sm">
                <Button variant="link"  className="h-auto p-0 text-green-600">
                  <Link href="/products">
                    <FaArrowLeft className="text-xs" /> Continue Shopping
                  </Link>
                </Button>
              <Button
  onClick={handelClearItemCart}
  variant="ghost"
  className="h-auto p-0 text-gray-500 hover:text-red-500"
>
  <FaTrashAlt className="text-xs" /> Clear all items
</Button>
              </div>
            </section>

            {/* Order summary */}
            <Card className="h-fit gap-0 overflow-hidden py-0 shadow-sm lg:sticky lg:top-6">
              <CardHeader className="bg-green-600 px-5 py-4 text-white">
                <CardTitle className="flex items-center gap-2">
                  <FaShoppingCart /> Order Summary
                </CardTitle>
                <p className="text-xs text-green-100">{numberOfCartItems} items in your cart</p>
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div className="flex items-center gap-3 rounded-lg bg-green-50 p-3">
                  <FaTruck className="text-green-600" />
                  <div className="text-sm">
                    <p className="font-semibold text-gray-900">Free Shipping!</p>
                    <p className="text-xs text-gray-600">You qualify for free delivery</p>
                  </div>
                </div>

                <dl className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Subtotal</dt>
                    <dd className="font-medium text-gray-900">
                      {totalCartPrice} <span className="text-xs text-gray-500">EGP</span>
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Shipping</dt>
                    <dd className="font-medium text-green-600">FREE</dd>
                  </div>
                </dl>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Total</span>
                  <span className="text-xl font-bold text-gray-900">
                    {totalCartPrice} <span className="text-xs font-normal text-gray-500">EGP</span>
                  </span>
                </div>

                <Button variant="outline" className="w-full border-dashed">
                  <FaTag className="text-xs" /> Apply Promo Code
                </Button>

                <Button  className="w-full bg-green-600 py-6 hover:bg-green-700">
                  <Link href="/checkout">
                    <FaLock className="text-xs" /> Secure Checkout
                  </Link>
                </Button>

                <div className="flex items-center justify-center gap-4 text-[11px] text-gray-500">
                  <span className="flex items-center gap-1">
                    <FaShieldAlt className="text-green-600" /> Secure Payment
                  </span>
                  <span className="flex items-center gap-1">
                    <FaTruck className="text-green-600" /> Fast Delivery
                  </span>
                </div>

                <div className="text-center">
                  <Button variant="link"  className="h-auto p-0 text-green-600">
                    <Link href="/products">
                      <FaHome className="text-xs" /> Continue Shopping
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </main>
  );
}