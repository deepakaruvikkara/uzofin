import "./styles/globals.scss";
import Header from "./components/layout/Header/Header";
import Hero from "./components/hero/Hero";
import Footer from "./components/layout/footer/Footer";
import CardSection from "./components/industry-standard/CardSection";
import PoweringTools from "./components/layout/powering-tools/PoweringTools";
import BusinessSection from "./components/BusinessSection/BusinessSection";
import WhyUzofin from "./components/layout/why-uzofin/WhyUzofin";
import BuildWithUs from "./components/layout/build-with-us/BuildWithUs";
import TheFuture from "./components/layout/the-future/TheFuture";

export default function App() {
  return (
    <>
      <Header />
      <Hero />
      <PoweringTools />
      <BusinessSection />
      <BuildWithUs />
      <WhyUzofin />
      <CardSection />
      <TheFuture />
      <Footer />
    </>
  );
}
