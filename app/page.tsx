import Navbar from "@/app/componetns/Navbar";
import Hero from "@/app/componetns/Hero";
import Categories from "@/app/componetns/Categories";
import FeatureProducts from "@/app/componetns/FeatureProducts";
import Services from "@/app/componetns/Services";
import PromoBanner from "@/app/componetns/PromoBanner";
import MostPopularProduct from "@/app/componetns/MostPopularProduct";
import PopularBrands from "@/app/componetns/PopularBrands";
import FAQ from "@/app/componetns/FAQ";
import CustomerReviews from "@/app/componetns/CustomerReviews";
import Footer from "@/app/componetns/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ✅ PAGE SPACING CONTROLLER */}
      <main className="flex flex-col gap-24">
        <Hero />
        <Categories />
        <FeatureProducts />
        <Services />
        <PromoBanner />
        <MostPopularProduct />
        <PopularBrands />
        <FAQ />
        <CustomerReviews />
      </main>

      <Footer />
    </>
  );
}
