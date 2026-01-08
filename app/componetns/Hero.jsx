import Image from "next/image";

export default function Hero() {
  const stats = [
    { value: "95%", label: "Happy Customer" },
    { value: "1 Million+", label: "Yearly Sale" },
    { value: "20k+", label: "Customer Rating" },
  ];

  return (
    <div>
      {/* HERO SECTION */}
      <section className="w-full grid grid-cols-1 md:grid-cols-2 min-h-[80vh] bg-[#F8FAFC]">
        
        {/* LEFT CONTENT */}
        <div className="m-auto flex flex-col justify-center px-6 md:px-20 text-center md:text-left">
          <h1 className="text-[48px] md:text-[64px] font-bold text-[#1E293B] leading-tight">
            Lorem ipsum <br /> dolor sit.
          </h1>

          <p className="w-auto mt-6 text-[#64748B] max-w-xl mx-auto md:mx-0 text-[16px]">
            Lorem ipsum dolor sit amet consectetur. Varius eu sed adipiscing
            pellentesque feugiat gravida tincidunt lobortis mi. Nisl sollicitudin
            in dictumst elementum amet nulla. Malesuada tempor consequat dui
            fringilla pretium. Egestas nibh et sociis enim nisl aliquet ultrices.
          </p>

          <div className="mt-8 flex gap-6 justify-center md:justify-start">
            <button className="w-auto sm:w-50 px-6 py-2 rounded-md border border-[#14B8A6] text-[#14B8A6] hover:bg-emerald-50 transition">
              Explore
            </button>
            <button className="w-auto sm:w-50 px-6 py-2 rounded-md bg-[#14B8A6] text-white hover:bg-emerald-600 transition">
              Buy Now
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full min-h-75 md:min-h-full">
          <Image
            src="/hero-img.svg"
            alt="Product"
            fill
            className="object-cover"
            priority
          />

          {/* Slider Buttons */}
          <div className="absolute bottom-6 right-6 flex gap-3">
            <button className="w-10 h-10 rounded-full bg-[#CBD5E1] shadow flex items-center justify-center">
              ←
            </button>
            <button className="w-10 h-10 rounded-full bg-[#14B8A6] text-white shadow flex items-center justify-center">
              →
            </button>
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="w-full bg-white py-10 mt-10 md:mt-15">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map((item, index) => (
              <div
                key={index}
                className="bg-[#F1F5F9] rounded-lg py-6 text-center"
              >
                <h3 className="font-bold text-[#1E293B] text-[36px]">
                  {item.value}
                </h3>
                <p className="mt-1 text-[#1E293B] text-[20px]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
