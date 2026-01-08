import Image from "next/image";

export default function Services() {
  const services = [
    {
      title: "Free Shipping",
      subtitle: "Above all Orders over 200rs.",
      icon: "/icons/shipping.svg",
    },
    {
      title: "Money Guarantee",
      subtitle: "45 Days for Exchange",
      icon: "/icons/guarantee.svg",
    },
    {
      title: "Online Support",
      subtitle: "24/7 Customer Care",
      icon: "/icons/support.svg",
    },
    {
      title: "Flexible Payment",
      subtitle: "Pay with multiple Credit Card",
      icon: "/icons/payment.svg",
    },
  ];

  return (
    <div>
    <section className="w-full bg-white  py-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4"
            >
              {/* Icon */}
              <div className="w-10 h-10 flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={48}
                  height={48}
                />
              </div>

              {/* Text */}
              <div>
                <h4 className="text-[20px] font-bold text-[#1E293B]">
                  {item.title}
                </h4>
                <p className="text-[16px] font-normal text-[#64748B] mt-1">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

   
    </div>
  );
}
