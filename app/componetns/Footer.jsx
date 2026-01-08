import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#1E293B] text-[#CBD5E1] pt-14">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-10">

          {/* Logo & Contact */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8  rounded-full flex items-center justify-center  font-bold">
                <Image 
                    src="/logo1.svg"
                    alt="logo1"
                    width={30}
                    height={30}
                />
              </div>
              <span className="text-[26px] font-bold text-white text-lg">Logo</span>
            </div>
            <div className="flex flex-col gap-3">
            <p className="text-[16px] font-semibold text-[#14B8A6]">Contact us</p>
            <p className="text-[14px] font-normal text-white">logo@gmail.com</p>
            <p className="text-[14px] font-normal text-white">+91 2345 67890</p>
            <p className="text-[14px] font-normal text-white">
              Lorem ipsum dolor sit amet consectetur. Nulla tempus elit nec.
            </p>
            </div>
            {/* Social Icons */}
            <div className="flex gap-4 mt-4 text-white">
              <span className="cursor-pointer">
                <Image 
                    src="/Facebook.svg"
                    alt="Facebook"
                    width={15}
                    height={15}
                />
              </span>
              <span className="cursor-pointer">
                 <Image 
                    src="/Linkedin.svg"
                    alt="Facebook"
                    width={15}
                    height={15}
                />
              </span>
              <span className="cursor-pointer">
                 <Image 
                    src="/Twitter.svg"
                    alt="Facebook"
                    width={15}
                    height={15}
                />
              </span>
              <span className="cursor-pointer">
                 <Image 
                    src="/Instagram.svg"
                    alt="Facebook"
                    width={15}
                    height={15}
                />
              </span>
            </div>
          </div>

          {/* Products Links */}
          <div>
            <h4 className="text-[#14B8A6] font-semibold mb-4 mt-13">Products Links</h4>
            <ul className="space-y-2 text-[14px] text-white">
              <li>Auctor volutpat.</li>
              <li>Fermetum turpis.</li>
              <li>Mi consequat.</li>
              <li>Amet venenatis.</li>
              <li>Convallis porttitor.</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#14B8A6] font-semibold mb-4 mt-13">Quick Links</h4>
            <ul className="space-y-2 text-[14px] text-white">
              <li>Egestas vitae.</li>
              <li>Viverra lorem ac.</li>
              <li>Eget ac tellus.</li>
              <li>Erat nulla.</li>
              <li>Vulputate proin.</li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-[#14B8A6] font-semibold mb-4 mt-13">Legal Links</h4>
            <ul className="space-y-2 text-[14px] text-white">
              <li>Egestas vitae.</li>
              <li>Viverra lorem ac.</li>
              <li>Eget ac tellus.</li>
              <li>Erat nulla.</li>
              <li>Vulputate proin.</li>
            </ul>
          </div>

          {/* App Links */}
          <div>
            <h4 className="text-[#14B8A6] font-medium mb-4 mt-13">Get the app</h4>

            <div className="flex flex-col gap-3">
              <Image
                src="/Apple.svg"
                alt="App Store"
                width={140}
                height={42}
              />
              <Image
                src="/google.svg"
                alt="Google Play"
                width={140}
                height={42}
              />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className=" border-[#334155] py-4 text-center text-sm text-[#94A3B8]">
          Copyright © 2026. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
