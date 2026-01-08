import Image from "next/image";

export default function CustomerReviews() {
  const reviews = [
    {
      name: "Floyd Miles",
      image: "/reviews/user1.svg",
      rating: 4,
      review:
        "ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    },
    {
      name: "Ronald Richards",
      image: "/reviews/user2.svg",
      rating: 5,
      review:
        "ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    },
    {
      name: "Savannah Nguyen",
      image: "/reviews/user3.svg",
      rating: 4,
      review:
        "ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.",
    },
  ];

  return (
    <section className="w-full bg-white py-14">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-[40px] font-semibold text-[#1E293B] mb-10">
          Customers Review
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((item, index) => (
            <div
              key={index}
              className="border-[1.8px] border-[#E2E8F0] rounded-xl p-6 bg-white"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-4">
                <Image
                  src={item.image}
                  alt={item.name}
                  width={48}
                  height={48}
                  className="rounded-md object-cover"
                />

                <div>
                  <h4 className="text-[20px] font-semibold text-[#1E293B]">
                    {item.name}
                  </h4>

                  {/* Stars */}
                  <div className="flex gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < item.rating
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Review */}
              <p className="text-[14px] font-normal  text-[#64748B] leading-relaxed">
                {item.review}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-8">
          <span className="w-2 h-2 rounded-full bg-[#14B8A6]"></span>
          <span className="w-2 h-2 rounded-full bg-[#CBD5E1]"></span>
          <span className="w-2 h-2 rounded-full bg-[#CBD5E1]"></span>
        </div>

      </div>
    </section>
  );
}
