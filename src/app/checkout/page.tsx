"use client";
import Link from "next/link";
import Image from "next/image";
import { useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import {
  FaArrowLeft,
  FaCheckCircle,
  FaCreditCard,
  FaHome,
  FaLock,
  FaMapMarkerAlt,
  FaMoneyBillWave,
  FaPhoneAlt,
  FaShieldAlt,
  FaShoppingBag,
  FaTruck,
  FaUndo,
} from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { cartContext } from "../_Context/CartContextProvider";
import { createCashOrder, createVisaOrder } from "@/Services/orders.action";
import { shippingAddressTypes } from "@/Types/Order.types";

const checkoutSchema = z.object({
  city: z.string().trim().min(2, "City is required"),
  details: z
    .string()
    .trim()
    .min(5, "Address details must be at least 5 characters"),
  phone: z
    .string()
    .trim()
    .regex(
      /^01[0125]\d{8}$/,
      "Enter a valid Egyptian phone number (e.g. 01012345678)",
    ),
  postalCode: z.string().trim().min(3, "Postal code is required"),
  type: z.enum(["cash", "online"], {
    message: "Choose a payment method",
  }),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

const savedAddress = {
  label: "Sadat City",
  city: "Sadat City",
  details: "Sadat City",
  phone: "01091516862",
  postalCode: "12345",
};

export default function CheckoutPage() {
  const {
    cartId,
    
    numberOfCartItems,
    totalCartPrice,
    cartProducts,
    setCartProducts,
    setTotalCartPrice,
    setNumberOfCartItems,
  } = useContext(cartContext);

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      city: "",
      details: "",
      phone: "",
      postalCode: "",
      type: "cash",
    },
  });

  async function handlePayment(values: CheckoutValues) {


     const userData:shippingAddressTypes = {
        shippingAddress:{
        details: values.details,
        phone: values.phone,
        city: values.city,
        postalCode: values.postalCode,
        }   
      };

    if (values.type === "cash") {
     

      const res = await createCashOrder(cartId, userData    );
      console.log("cash order response", res);

      if (res?.status === "success") {
        toast.success(res.message ?? "Order placed successfully");
        setCartProducts([]);
        setTotalCartPrice(0);
        setNumberOfCartItems(0);
      } else {
        toast.error(res?.message ?? "Could not place the order");
      }
    }

    else if (values.type=="online"){
const res = await createVisaOrder(cartId,userData)
window.open(res?.session?.url)
console.log("resdfds",res)

    }

    // Online payment uses a different endpoint and is not handled here yet.
  }

  function applySavedAddress() {
    form.setValue("city", savedAddress.city, { shouldValidate: true });
    form.setValue("details", savedAddress.details, { shouldValidate: true });
    form.setValue("phone", savedAddress.phone, { shouldValidate: true });
    form.setValue("postalCode", savedAddress.postalCode, {
      shouldValidate: true,
    });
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
            <li>
              <Link href="/cart" className="hover:text-green-600">
                Cart
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-gray-800" aria-current="page">
              Checkout
            </li>
          </ol>
        </nav>

        {/* Heading */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600 text-white">
                <FaShoppingBag />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">
                Complete Your Order
              </h1>
            </div>
            <p className="mt-1 text-sm text-gray-600">
              Review your items and complete your purchase
            </p>
          </div>
          <Button variant="link"  className="h-auto p-0 text-green-600">
            <Link href="/cart">
              <FaArrowLeft className="text-xs" /> Back to Cart
            </Link>
          </Button>
        </div>

        <form onSubmit={form.handleSubmit(handlePayment)}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left column: shipping + payment */}
            <div className="space-y-6 lg:col-span-2">
              {/* Shipping address */}
              <Card className="gap-0 overflow-hidden py-0 shadow-sm">
                <CardHeader className="bg-green-600 px-5 py-4 text-white">
                  <CardTitle className="flex items-center gap-2">
                    <FaMapMarkerAlt /> Shipping Address
                  </CardTitle>
                  <p className="text-xs text-green-100">
                    Where should we deliver your order?
                  </p>
                </CardHeader>

                <CardContent className="space-y-5 p-5">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-900">
                      Saved Addresses
                    </p>
                    <button
                      type="button"
                      onClick={applySavedAddress}
                      className="flex w-full items-start gap-3 rounded-lg border border-green-500 bg-green-50 p-4 text-left"
                    >
                      <FaMapMarkerAlt className="mt-1 text-green-600" />
                      <div className="text-sm">
                        <p className="font-semibold text-gray-900">
                          {savedAddress.label}
                        </p>
                        <p className="text-gray-600">{savedAddress.city}</p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                          <FaPhoneAlt /> {savedAddress.phone}
                        </p>
                      </div>
                    </button>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg bg-green-50 p-3 text-sm">
                    <FaCheckCircle className="mt-0.5 text-green-600" />
                    <div>
                      <p className="font-semibold text-gray-900">
                        Delivery Information
                      </p>
                      <p className="text-xs text-gray-600">
                        Please ensure your address is accurate for smooth
                        delivery.
                      </p>
                    </div>
                  </div>

                  <Controller
                    control={form.control}
                    name="city"
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="city">City *</FieldLabel>
                        <Input
                          {...field}
                          id="city"
                          placeholder="e.g. Cairo, Alexandria, Giza"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    control={form.control}
                    name="details"
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="details">
                          Street Address *
                        </FieldLabel>
                        <Textarea
                          {...field}
                          id="details"
                          placeholder="Street name, building number, floor, apartment..."
                          className="min-h-24"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    control={form.control}
                    name="postalCode"
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="postalCode">
                          Postal Code *
                        </FieldLabel>
                        <Input
                          {...field}
                          id="postalCode"
                          placeholder="e.g. 12345"
                          inputMode="numeric"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    control={form.control}
                    name="phone"
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="phone">Phone Number *</FieldLabel>
                        <Input
                          {...field}
                          id="phone"
                          placeholder="01xxxxxxxxx"
                          inputMode="tel"
                          aria-invalid={fieldState.invalid}
                        />
                        <p className="text-xs text-gray-500">
                          Egyptian numbers only
                        </p>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Payment method */}
              <Card className="gap-0 overflow-hidden py-0 shadow-sm">
                <CardHeader className="bg-green-600 px-5 py-4 text-white">
                  <CardTitle className="flex items-center gap-2">
                    <FaCreditCard /> Payment Method
                  </CardTitle>
                  <p className="text-xs text-green-100">
                    Choose how you&apos;d like to pay
                  </p>
                </CardHeader>

                <CardContent className="space-y-4 p-5">
                  <Controller
                    control={form.control}
                    name="type"
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <RadioGroup
                          value={field.value}
                          onValueChange={field.onChange}
                          className="space-y-3"
                          aria-invalid={fieldState.invalid}
                        >
                          <label
                            htmlFor="pay-cash"
                            className={`flex cursor-pointer items-center gap-4 rounded-lg border p-4 ${
                              field.value === "cash"
                                ? "border-green-500 bg-green-50"
                                : "border-gray-200"
                            }`}
                          >
                            <RadioGroupItem
                              value="cash"
                              id="pay-cash"
                              className="sr-only"
                            />
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-600 text-white">
                              <FaMoneyBillWave />
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">
                                Cash on Delivery
                              </p>
                              <p className="text-xs text-gray-500">
                                Pay when your order arrives at your doorstep
                              </p>
                            </div>
                            {field.value === "cash" && (
                              <FaCheckCircle className="text-green-600" />
                            )}
                          </label>

                          <label
                            htmlFor="pay-online"
                            className={`flex cursor-pointer items-center gap-4 rounded-lg border p-4 ${
                              field.value === "online"
                                ? "border-green-500 bg-green-50"
                                : "border-gray-200"
                            }`}
                          >
                            <RadioGroupItem
                              value="online"
                              id="pay-online"
                              className="sr-only"
                            />
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
                              <FaCreditCard />
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">
                                Pay Online
                              </p>
                              <p className="text-xs text-gray-500">
                                Secure payment with credit or debit card via
                                Stripe
                              </p>
                            </div>
                            {field.value === "online" && (
                              <FaCheckCircle className="text-green-600" />
                            )}
                          </label>
                        </RadioGroup>
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <div className="flex items-center gap-3 rounded-lg bg-green-50 p-3 text-xs text-green-700">
                    <FaShieldAlt />
                    <span>
                      Secure & Encrypted: your payment info is protected.
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right column: order summary */}
            <Card className="h-fit gap-0 overflow-hidden py-0 shadow-sm lg:sticky lg:top-6">
              <CardHeader className="bg-green-600 px-5 py-4 text-white">
                <CardTitle className="flex items-center gap-2">
                  <FaShoppingBag /> Order Summary
                </CardTitle>
                <p className="text-xs text-green-100">
                  {numberOfCartItems} items
                </p>
              </CardHeader>

              <CardContent className="space-y-4 p-5">
                <div className="max-h-64 space-y-3 overflow-y-auto">
                  {cartProducts.map((item, index) => {
                    const product = item.product;
                    if (!product) return null;

                    return (
                      <div
                        key={item._id ?? `${product.id}-${index}`}
                        className="flex items-center gap-3 rounded-lg bg-gray-50 p-2"
                      >
                        {product.imageCover ? (
                          <Image
                            src={product.imageCover}
                            alt={product.title ?? "Product image"}
                            width={48}
                            height={48}
                            className="h-12 w-12 shrink-0 rounded-md bg-white object-contain"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-white text-[8px] text-gray-400">
                            No image
                          </div>
                        )}

                        <div className="flex-1 text-sm">
                          <p className="font-medium text-gray-900">
                            {product.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {item.count} × {item.price} EGP
                          </p>
                        </div>

                        <p className="text-sm font-semibold text-gray-900">
                          {item.price * item.count} EGP
                        </p>
                      </div>
                    );
                  })}
                </div>

                <Separator />

                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Subtotal</dt>
                    <dd className="font-medium text-gray-900">
                      {totalCartPrice} EGP
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Shipping</dt>
                    <dd className="font-medium text-green-600">FREE</dd>
                  </div>
                </dl>

                <Separator />

                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">Total</span>
                  <span className="text-xl font-bold text-gray-900">
                    {totalCartPrice}{" "}
                    <span className="text-xs font-normal text-gray-500">
                      EGP
                    </span>
                  </span>
                </div>

                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="w-full bg-green-600 py-6 hover:bg-green-700"
                >
                  <FaLock className="text-xs" />
                  {form.formState.isSubmitting
                    ? "Placing Order..."
                    : "Place Order"}
                </Button>

                <div className="flex items-center justify-center gap-4 text-[11px] text-gray-500">
                  <span className="flex items-center gap-1">
                    <FaShieldAlt className="text-green-600" /> Secure
                  </span>
                  <span className="flex items-center gap-1">
                    <FaTruck className="text-green-600" /> Fast Delivery
                  </span>
                  <span className="flex items-center gap-1">
                    <FaUndo className="text-green-600" /> Easy Returns
                  </span>
                </div>

                <div className="text-center">
                  <Button
                    variant="link"
                    
                    className="h-auto p-0 text-green-600"
                  >
                    <Link href="/products">
                      <FaHome className="text-xs" /> Continue Shopping
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </form>
      </div>
    </main>
  );
}