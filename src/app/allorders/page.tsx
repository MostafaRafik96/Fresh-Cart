import Link from "next/link";
import Image from "next/image";
import {
  FaBox,
  FaBoxOpen,
  FaChevronDown,
  FaCreditCard,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { getUserOrders  } from "@/Services/orders.action";
import { IOrder } from "@/Types/Order.types";

function getStatus(order: IOrder) {
  if (order.isDelivered)
    return { label: "Delivered", className: "bg-green-100 text-green-700" };
  if (order.paymentMethodType === "card")
    return { label: "Online pay", className: "bg-blue-100 text-blue-700" };
  return { label: "Processing", className: "bg-yellow-100 text-yellow-700" };
}

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function OrdersPage() {
  // Replace with the logged-in user's id from your session or token.
  const userId = "6407cf6f515bdcf347c09f17";
  const orders = await getUserOrders(userId);

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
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
              My Orders
            </li>
          </ol>
        </nav>

        {/* Heading */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600 text-white">
              <FaBoxOpen />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
              <p className="text-sm text-gray-600">
                Track and manage your orders
              </p>
            </div>
          </div>
          <Link
            href="/products"
            className="text-sm text-green-600 hover:text-green-700"
          >
            Continue Shopping
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-xl border bg-white p-10 text-center">
            <p className="mb-4 text-gray-600">You have no orders yet.</p>
            <Link
              href="/products"
              className="inline-flex rounded-full bg-green-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
            >
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, index) => {
              const status = getStatus(order);
              const itemCount = order.cartItems.reduce(
                (sum, item) => sum + item.count,
                0
              );
              const subtotal = order.cartItems.reduce(
                (sum, item) => sum + item.price * item.count,
                0
              );
              const cover = order.cartItems[0]?.product.imageCover;

              return (
                <details
                  key={order._id}
                  open={index === 0}
                  className="group overflow-hidden rounded-xl border bg-white shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 p-4">
                    {cover ? (
                      <Image
                        src={cover}
                        alt={order.cartItems[0].product.title}
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-md bg-gray-50 object-contain"
                      />
                    ) : (
                      <div className="h-14 w-14 rounded-md bg-gray-50" />
                    )}

                    <div className="min-w-0 flex-1 space-y-1">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-xs font-medium ${status.className}`}
                      >
                        {status.label}
                      </span>
                      <p className="text-sm font-semibold text-gray-900">
                        #{order._id.slice(-5)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(order.createdAt)} · {itemCount} items ·{" "}
                        {order.shippingAddress.city}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        {order.totalOrderPrice}{" "}
                        <span className="text-xs font-normal text-gray-500">
                          EGP
                        </span>
                      </p>
                      <span className="mt-2 inline-flex items-center gap-1 rounded-md border px-3 py-1 text-xs font-medium text-gray-700">
                        Details
                        <FaChevronDown className="text-[10px] transition-transform group-open:rotate-180" />
                      </span>
                    </div>
                  </summary>

                  <div className="space-y-4 border-t bg-gray-50 p-4">
                    <div>
                      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-900">
                        <FaBox className="text-green-600" /> Order Items
                      </p>
                      <div className="space-y-2">
                        {order.cartItems.map((item, i) => (
                          <div
                            key={item._id ?? `${item.product._id}-${i}`}
                            className="flex items-center gap-3 rounded-lg bg-white p-2"
                          >
                            <Image
                              src={item.product.imageCover}
                              alt={item.product.title}
                              width={40}
                              height={40}
                              className="h-10 w-10 rounded-md object-contain"
                            />
                            <div className="flex-1 text-sm">
                              <p className="font-medium text-gray-900">
                                {item.product.title}
                              </p>
                              <p className="text-xs text-gray-500">
                                {item.count} × {item.price} EGP
                              </p>
                            </div>
                            <p className="text-sm font-semibold text-gray-900">
                              {item.price * item.count} EGP
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="rounded-lg bg-white p-4 text-sm">
                        <p className="mb-2 flex items-center gap-2 font-semibold text-gray-900">
                          <FaMapMarkerAlt className="text-green-600" />
                          Delivery Address
                        </p>
                        <p className="text-gray-700">
                          {order.shippingAddress.city}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.shippingAddress.details}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {order.shippingAddress.phone}
                        </p>
                      </div>

                      <div className="rounded-lg bg-amber-50 p-4 text-sm">
                        <p className="mb-2 flex items-center gap-2 font-semibold text-gray-900">
                          <FaCreditCard className="text-amber-600" /> Order
                          Summary
                        </p>
                        <dl className="space-y-1">
                          <div className="flex justify-between">
                            <dt className="text-gray-600">Subtotal</dt>
                            <dd>{subtotal} EGP</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-gray-600">Shipping</dt>
                            <dd className="text-green-600">
                              {order.shippingPrice
                                ? `${order.shippingPrice} EGP`
                                : "Free"}
                            </dd>
                          </div>
                          <div className="mt-2 flex justify-between border-t pt-2 font-semibold">
                            <dt>Total</dt>
                            <dd>{order.totalOrderPrice} EGP</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                </details>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}