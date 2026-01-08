import Image from "next/image";

export default function PromoBanner() {
  return (
    <section className="w-full py-14 bg-[#ECFEFF]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Banner */}
        <div className="relative w-full min-h-105 md:min-h-137.5 rounded-2xl overflow-hidden">

          {/* Background Image */}
          <Image
            src="/promo-model.svg"
            alt="Promo Banner"
            fill
            className="object-cover"
            priority
          />

          {/* Content ON IMAGE */}
          <div className="absolute inset-0 flex items-center">
            <div className="px-6 sm:px-8 md:px-14 w-full md:w-1/2 ml-0 md:ml-6 text-center md:text-left">
              <h2 className="text-[36px] md:text-[64px] font-bold text-white leading-tight">
                Lorem ipsum <br /> dolor sit.
              </h2>

              <p className="mt-4 text-[14px] md:text-[16px] font-normal text-white max-w-md mx-auto md:mx-0">
                Lorem ipsum dolor sit amet consectetur. Varius eu sed adipiscing
                pellentesque feugiat gravida tincidunt lobortis mi. Nisl
                sollicitudin in dictumst elementum amet nulla. Malesuada tempor
                consequat dui fringilla pretium. Egestas nibh et sociis enim nisl
                aliquet ultrices.
              </p>

              <button className="mt-6 px-6 py-2 rounded-md bg-white text-[#0F766E] text-sm font-medium w-full sm:w-50">
                Buy Now
              </button>
            </div>
          </div>

          {/* Discount Badge */}
          <div className="absolute top-4 right-4 md:top-8 md:right-8 bg-white text-[#14B8A6] font-semibold text-base md:text-lg w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-center leading-tight shadow">
            60% <br /> off
          </div>

        </div>
      </div>
    </section>
  );
}
