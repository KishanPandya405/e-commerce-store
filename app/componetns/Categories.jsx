import Image from "next/image";

export default function Categories() {
  const categories = [
    { name: "Men", icon: "/icons/men.svg" },
    { name: "Women", icon: "/icons/women.svg" },
    { name: "Kids", icon: "/icons/kids.svg" },
    { name: "Cosmetics", icon: "/icons/cosmetics.svg" },
    { name: "Accessories", icon: "/icons/accessories.svg" },
    { name: "Home", icon: "/icons/home.svg" },
    { name: "Footwears", icon: "/icons/footwear.svg" },
    { name: "Sports", icon: "/icons/sports.svg" },
  ];

  return (
    <section className="w-full bg-white py-12">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-[40px] font-semibold text-[#1E293B] mb-8 text-center sm:text-left">
          Categories
        </h2>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6">
          {categories.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3 cursor-pointer"
            >
              <div className="w-16 h-16 md:w-25 md:h-25 rounded-full bg-[#F1F5F9] flex items-center justify-center hover:bg-[#E2E8F0] transition">
                <Image
                  src={item.icon}
                  alt={item.name}
                  width={40}
                  height={40}
                  className="md:w-12.5 md:h-12.5"
                />
              </div>

              <p className="text-[14px] md:text-[16px] font-medium text-[#1E293B] text-center">
                {item.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
