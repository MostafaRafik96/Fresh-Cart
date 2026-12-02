import Link from "next/link";
import { FaHome, FaSearch, FaShoppingBag } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-600">
          <FaSearch className="text-3xl" />
        </div>

        <p className="text-sm font-semibold uppercase tracking-wide text-green-600">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-gray-600">
          The page you are looking for may have been moved, renamed, or never existed.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button  className="bg-green-600 hover:bg-green-700">
            <Link href="/">
              <FaHome className="text-xs" /> Back to Home
            </Link>
          </Button>
          <Button  variant="outline">
            <Link href="/products">
              <FaShoppingBag className="text-xs" /> Browse Products
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}