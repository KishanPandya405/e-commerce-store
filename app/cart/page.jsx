"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSelector, useDispatch } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../../store/cartSlice";
import Footer from "../componetns/Footer";
import Navbar from "../componetns/Navbar";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Coupon state
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  // Calculations
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  const discountAmount = (subtotal * discount) / 100;
  const grandTotal = subtotal - discountAmount;

  return (
    <div>
      <Navbar />

      <section className="w-full bg-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* Table Header (Desktop only) */}
          <div className="hidden md:grid grid-cols-6 text-[18px] uppercase font-semibold items-center pl-3 bg-[#F0FDFA] text-[#1E293B] py-4">
            <div className="col-span-2">Product Details</div>
            <div>Price</div>
            <div>Quantity</div>
            <div>Shipping</div>
            <div>Subtotal</div>
          </div>

          {/* Empty Cart */}
          {cartItems.length === 0 && (
            <p className="py-10 text-center text-gray-500">
              Your cart is empty
            </p>
          )}

          {/* Cart Items */}
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-0 items-center py-6 "
            >
              {/* Product */}
              <div className="md:col-span-2 flex gap-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={80}
                  height={100}
                  className="rounded-md object-cover"
                />
                <h4 className="text-[16px] md:text-[18px] font-medium text-[#1E293B]">
                  {item.name}
                </h4>
              </div>

              {/* Price */}
              <div className="text-[#64748B] md:text-[18px]">
                <span className="md:hidden font-semibold">Price: </span>
                Rs.{item.price}
              </div>

              {/* Quantity */}
              <div>
                <div className="inline-flex items-center gap-3 bg-[#E2E8F0] rounded-md px-4 py-1">
                  <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
                </div>
              </div>

              {/* Shipping */}
              <div className="text-[#64748B] md:text-[18px]">
                <span className="md:hidden font-semibold">Shipping: </span>
                FREE
              </div>

              {/* Subtotal */}
              <div className="flex items-center justify-between pr-6">
                <span className="text-[#64748B] md:text-[18px]">
                  <span className="md:hidden font-semibold">Subtotal: </span>
                  Rs.{item.price * item.qty}
                </span>
                <button onClick={() => dispatch(removeFromCart(item.id))}>
                  <Image
                    src="/trash-2.svg"
                    alt="Delete"
                    width={20}
                    height={20}
                  />
                </button>
              </div>
            </div>
          ))}

          {/* Bottom Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-10">

            {/* Coupon Section */}
            <div>
              <h4 className="text-[18px] font-semibold mb-2 text-[#1E293B]">
                Discount Codes
              </h4>
              <p className="text-[16px] text-[#807D7E] mb-4">
                Enter your coupon code if you have one
              </p>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="kp10"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  className="border border-[#BEBCBD] rounded-md px-3 py-2 text-sm w-full"
                />
                <button
                  onClick={() => {
                    if (coupon.trim().toUpperCase() === "KP10") {
                      setDiscount(10);
                    } else {
                      setDiscount(0);
                      alert("Invalid Coupon Code");
                    }
                  }}
                  className="bg-[#14B8A6] px-6 py-2 text-white rounded-md text-sm"
                >
                  Apply Coupon
                </button>
              </div>

              <Link
                href="/"
                className="inline-block mt-6 px-6 py-2 border border-[#BEBCBD] rounded-md text-[#14B8A6]"
              >
                Continue Shopping
              </Link>
            </div>

            {/* Summary */}
            <div className="bg-[#ECFEFF] rounded-xl p-6">
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-[18px] md:text-[22px] text-[#1E293B]">
                  <span>Sub Total</span>
                  <span>Rs.{subtotal}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-[16px] text-[#1E293B]">
                    <span>Discount (KP10)</span>
                    <span>- Rs.{discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-[18px] md:text-[22px] text-[#1E293B]">
                  <span>Shipping</span>
                  <span>Rs.00</span>
                </div>

                <div className="flex justify-between font-semibold border-t pt-3">
                  <span>Grand Total</span>
                  <span>Rs.{grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full mt-6 bg-[#14B8A6] text-white py-3 rounded-md text-sm">
                Proceed To Checkout
              </button>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
