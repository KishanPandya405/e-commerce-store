"use client";

import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";

export default function Navbar() {
  const cartCount = useSelector(
    (state) => state.cart.items.reduce((sum, item) => sum + item.qty, 0)
  );

  return (
    <header className="w-full">
      <div className="w-full mx-auto px-4 sm:px-6 py-4 flex items-center justify-between md:justify-around">

        {/* Logo */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Image
            src="/logo.svg"
            alt="logo"
            width={30}
            height={30}
            className="rounded-lg object-cover"
            priority
          />

          <span className="font-bold text-[22px] sm:text-[26px] text-[#14B8A6]">
            Logo
          </span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm text-gray-700">
          <Link href="/" className="text-[#14B8A6] font-medium">Home</Link>

          <div className="flex flex-row gap-1.5 items-center">
            <Link href="/">Categories</Link>
            <Image src="/down.svg" alt="user" width={15} height={15} />
          </div>

          <Link href="#">Explore</Link>
          <Link href="#">About</Link>
          <Link href="#">Blog</Link>
          <Link href="#">Contact Us</Link>
        </nav>

        {/* Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button className="w-9 h-9 bg-[#F1F5F9] flex items-center justify-center">
            <Image src="/search.svg" alt="search" width={20} height={20} />
          </button>

          <button className="w-9 h-9 bg-[#F1F5F9] flex items-center justify-center">
            <Image src="/user-circle.svg" alt="user" width={20} height={20} />
          </button>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative w-9 h-9 bg-[#F1F5F9] flex items-center justify-center cursor-pointer"
          >
            <Image src="/cart.svg" alt="cart" width={35} height={35} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

      </div>
    </header>
  );
}
