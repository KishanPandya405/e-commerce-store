"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { useRouter } from "next/navigation";

export default function MostPopularProduct() {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();
  const router = useRouter();

  // ✅ Get cart items from Redux
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.slice(8, 16)));
  }, []);

  return (
    <section className="w-full bg-[#F8FAFC] py-14">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-[40px] font-semibold text-[#1E293B]">
            Most Popular Products
          </h2>
          <button className="w-50 h-11 px-4 py-2 text-sm rounded-md bg-[#14B8A6] text-white">
            View All
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => {
            // ✅ Check if product already in cart
            const isInCart = cartItems.some(
              (item) => item.id === product.id
            );

            return (
              <div
                key={product.id}
                className="bg-white rounded-xl border-[#E2E8F0] shadow-sm overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-52 bg-[#F1F5F9]">
                  <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain p-6"
                  />
                  <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center">
                    <Image
                      src="/icons/heart.svg"
                      alt="heart"
                      width={20}
                      height={20}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Rating */}
                  <div className="w-12 h-5 rounded-b-sm flex items-center gap-1 text-sm mb-1 bg-[#F1F5F9] border-[#94A3B8]">
                    <span className="text-[14px] font-semibold text-[#1E293B] pl-2">
                      {product.rating?.rate}
                    </span>
                    <span className="text-yellow-500">★</span>
                  </div>

                  <h3 className="text-[18px] font-bold text-[#1E293B] line-clamp-1">
                    {product.title}
                  </h3>

                  <p className="text-[14px] font-normal text-[#64748B] mt-1 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-[#1E293B] font-semibold">
                      Rs.{product.price}
                    </span>
                    <span className="text-[14px] font-semibold line-through text-[#64748B]">
                      Rs.{(product.price * 1.2).toFixed(2)}
                    </span>
                    <span className="text-xs text-[#EF4444]">(18% off)</span>
                  </div>

                  {/* ✅ BUTTON STATE CHANGE */}
                  {!isInCart ? (
                    <button
                      onClick={() =>
                        dispatch(
                          addToCart({
                            id: product.id,
                            name: product.title,
                            price: product.price,
                            image: product.image,
                          })
                        )
                      }
                      className="w-full mt-4 py-2 rounded-md bg-[#14B8A6] text-white cursor-pointer"
                    >
                      Add To Cart
                    </button>
                  ) : (
                    <button
                      onClick={() => router.push("/cart")}
                      className="w-full mt-4 py-2 rounded-md bg-[#E2E8F0] text-[#14B8A6] font-semibold cursor-pointer"
                    >
                      ✓ Added · Go to Cart
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
