import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Products from "../components/Products";
import Testimonials from "../components/Testimonials";
import CounterSection from "../components/CounterSection";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

import "../styles/Home.css";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Products />
      <Testimonials />
      <CounterSection />
      <Newsletter />
      <Footer />
    </>
  );
}

export default Home;