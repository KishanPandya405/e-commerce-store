"use client";

import { useState } from "react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const faqs = [
    {
      question:
        "Lorem ipsum dolor sit amet consectetur quam ipsum aliquam tortor non nullam ?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Nulla pellentesque vitae id molestie integer viverra fermentum turpis tellus. Condimentum integer elementum euismod ultrices vulputate vitae amet tincidunt. Sed lorem facilisis ultricies euismod in. Cras imperdiet pellentesque facilisis at. Iaculis tellus vitae enim velit. Tortor quis in ipsum amet non lacus.",
    },
    {
      question:
        "Lorem ipsum dolor sit amet consectetur quam ipsum aliquam tortor non nullam ?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Nulla pellentesque vitae id molestie integer viverra fermentum turpis tellus.",
    },
    {
      question:
        "Lorem ipsum dolor sit amet consectetur quam ipsum aliquam tortor non nullam ?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Sed lorem facilisis ultricies euismod in.",
    },
    {
      question:
        "Lorem ipsum dolor sit amet consectetur quam ipsum aliquam tortor non nullam ?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Cras imperdiet pellentesque facilisis at.",
    },
  ];

  return (
    <section className="w-full bg-[#F8FAFC] py-14">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <h2 className="text-[40px] font-semibold text-[#1E293B] mb-8">
          FAQ
        </h2>

        {/* FAQ List */}
        <div className="bg-[#F8FAFC] rounded-xl  divide-y">
          {faqs.map((faq, index) => (
            <div key={index} className="px-6 py-4">
              <button
                onClick={() =>
                  setActiveIndex(activeIndex === index ? -1 : index)
                }
                className="w-full flex items-center justify-between text-left"
              >
                <span className="text-[20px] md:text-base font-medium text-[#1E293B]">
                  {index + 1}. {faq.question}
                </span>

                <span className="text-xl font-semibold text-[#14B8A6]">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>
               
              {activeIndex === index && (
               
                <p className="mt-4 text-[16px] font-normal text-[#64748B] leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
