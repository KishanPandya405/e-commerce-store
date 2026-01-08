import Image from "next/image";

export default function PopularBrands() {
  const brands = [
    { name: "Adidas", logo: "/brands/adidas.svg" },
    { name: "Chanel", logo: "/brands/chanel.svg" },
    { name: "Puma", logo: "/brands/puma.svg" },
    { name: "Skechers", logo: "/brands/skechers.svg" },
    { name: "Forever 21", logo: "/brands/forever21.svg" },
    { name: "Fila", logo: "/brands/fila.svg" },
    { name: "Lacoste", logo: "/brands/lacoste.svg" },
    { name: "Brand", logo: "/brands/08.svg" },
  ];

  return (
    <section className="w-full bg-white py-14">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-[40px] font-semibold text-[#1E293B] mb-8 text-center sm:text-left">
          Popular Brands
        </h2>

        {/* Logos */}
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-6 md:gap-8">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center grayscale opacity-60 hover:opacity-100 transition"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={80}
                height={80}
                className="object-contain md:w-25 md:h-25"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
