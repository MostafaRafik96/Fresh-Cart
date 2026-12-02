"use client";
import Link from "next/link";
import Image from "next/image";
import { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { FaHeart, FaShoppingCart, FaTrashAlt } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { cartContext } from "../_Context/CartContextProvider";
import { addTooProduct } from "@/Services/Cart.Action";
import { getWishlist, removeFromWishlist } from "@/Services/Wishlist.Actions";
import { IWishlistProduct } from "@/Types/Wishlist.Types";

export default function WishlistPage() {
  const { setCartProducts, setTotalCartPrice, setNumberOfCartItems } =
    useContext(cartContext);

  const [items, setItems] = useState<IWishlistProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await getWishlist();
      setItems(res?.data ?? []);
      setLoading(false);
    }
    load();
  }, []);

  async function handleRemove(productId: string) {
    setBusyId(productId);
    const resss = await removeFromWishlist(productId);
    console.log("res wishlist",resss)

    if (resss?.status === "success") {
      setItems((prev) => prev.filter((item) => item.id !== productId));
      toast.success(resss.message ?? "Removed from wishlist");
    } else {
      toast.error(resss?.message ?? "Could not remove the item");
    }
    setBusyId(null);
  }

  async function handleAddToCart(productId: string) {
    setBusyId(productId);
    const res = await addTooProduct(productId);

    if (res?.status === "success") {
      setCartProducts(res.data.products);
      setTotalCartPrice(res.data.totalCartPrice);
      setNumberOfCartItems(res.numOfCartItems);
      toast.success(res.message ?? "Added to cart");
    } else {
      toast.error(res?.message ?? "Could not add to cart");
    }
    setBusyId(null);
  }

  async function handleClearAll() {
    if (items.length === 0) return;
    if (!window.confirm("Remove all items from your wishlist?")) return;

    setClearing(true);
    const results = await Promise.all(
      items.map((item) => removeFromWishlist(item.id))
    );

    // Keep only the items whose removal failed.
    const remaining = items.filter((_, i) => results[i]?.status !== "success");
    setItems(remaining);

    if (remaining.length === 0) {
      toast.success("Your wishlist is cleared");
    } else {
      toast.error(`${remaining.length} item(s) could not be removed`);
    }
    setClearing(false);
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
              Wishlist
            </li>
          </ol>
        </nav>

        {/* Heading */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500 text-white">
              <FaHeart />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Wishlist</h1>
              <p className="text-sm text-gray-600">{items.length} items saved</p>
            </div>
          </div>

          <Button
            variant="outline"
            onClick={handleClearAll}
            disabled={items.length === 0 || clearing}
            className="gap-2 border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <FaTrashAlt className="text-xs" />
            {clearing ? "Clearing..." : "Clear all"}
          </Button>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
          <div className="hidden grid-cols-[2fr_1fr_1fr_1.2fr] gap-4 border-b bg-gray-50 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 md:grid">
            <span>Product</span>
            <span className="text-center">Price</span>
            <span className="text-center">Status</span>
            <span className="text-right">Actions</span>
          </div>

          {loading ? (
            <div className="p-10 text-center text-sm text-gray-500">
              Loading your wishlist...
            </div>
          ) : items.length === 0 ? (
            <div className="p-10 text-center">
              <p className="mb-4 text-gray-600">Your wishlist is empty.</p>
              <Button  className="bg-green-600 hover:bg-green-700">
                <Link href="/products">Start shopping</Link>
              </Button>
            </div>
          ) : (
            <ul className="divide-y">
              {items.map((item) => {
                const inStock = item.quantity > 0;
                const hasDiscount = !!item.priceAfterDiscount;
                const busy = busyId === item.id;

                return (
                  <li
                    key={item._id ?? item.id}
                    className="grid grid-cols-1 items-center gap-4 px-5 py-4 md:grid-cols-[2fr_1fr_1fr_1.2fr]"
                  >
                    {/* Product */}
                    <div className="flex items-center gap-4">
                      <Link
                        href={`/products/${item.id}`}
                        className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border bg-gray-50"
                      >
                        <Image
                          src={item.imageCover}
                          alt={item.title}
                          fill
                          sizes="64px"
                          className="object-contain p-1"
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.id}`}
                          className="line-clamp-2 text-sm font-medium text-gray-900 hover:text-green-600"
                        >
                          {item.title}
                        </Link>
                        <p className="text-xs text-gray-500">
                          {item.category?.name}
                        </p>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-sm md:text-center">
                      <p className="font-semibold text-gray-900">
                        {hasDiscount ? item.priceAfterDiscount : item.price} EGP
                      </p>
                      {hasDiscount && (
                        <p className="text-xs text-gray-400 line-through">
                          {item.price} EGP
                        </p>
                      )}
                    </div>

                    {/* Status */}
                    <div className="md:text-center">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                          inStock
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            inStock ? "bg-green-500" : "bg-red-500"
                          }`}
                        />
                        {inStock ? "In Stock" : "Out of Stock"}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 md:justify-end">
                      <Button
                        size="sm"
                        disabled={!inStock || busy}
                        onClick={() => handleAddToCart(item.id)}
                        className="gap-2 bg-green-600 hover:bg-green-700"
                      >
                        <FaShoppingCart className="text-xs" /> Add to Cart
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        disabled={busy}
                        aria-label={`Remove ${item.title}`}
                        onClick={() => handleRemove(item.id)}
                        className="border-red-100 bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600"
                      >
                        <FaTrashAlt className="text-xs" />
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="mt-6">
          <Link href="/products" className="text-sm text-green-600 hover:text-green-700">
            ← Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}