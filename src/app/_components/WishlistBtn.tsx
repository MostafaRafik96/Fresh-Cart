"use client";
import { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";
import { addToWishlist, removeFromWishlist } from "@/Services/Wishlist.Actions";

export default function WishlistBtn({ productId }: { productId: string }) {
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);



  async function handleClick() {
    setBusy(true);

    if (!saved) {
      const res = await addToWishlist(productId);
      console.log("add to wishlist", res);
      console.log("res?.message",res?.message)

      if (res?.status === "success") {
        setSaved(true);
        toast.success(res.message ?? "Added to wishlist");
      } else {
        toast.error(res?.message);
      }
    } else {
      const res = await removeFromWishlist(productId);
      console.log("remove from wishlist", res);

      if (res?.status === "success") {
        setSaved(false);
        toast.success(res.message ?? "Removed from wishlist");
      } else {
        toast.error(res?.message ?? "Could not remove from wishlist");
      }
    }

    setBusy(false);
  }

  return (
    <button
      type="button"
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      aria-pressed={saved}
      disabled={busy}
      onClick={handleClick}
      className={`flex items-center justify-center p-2 rounded-full shadow-md transition-all duration-200 hover:scale-110 disabled:opacity-60 ${
        saved
          ? "bg-red-500 text-white hover:bg-red-600"
          : "bg-white text-gray-600 hover:text-red-500"
      }`}
    >
      {saved ? <FaHeart className="w-5 h-5" /> : <CiHeart className="w-5 h-5" />}
    </button>
  );
}