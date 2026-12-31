import AboutSection from "./AboutSection";
import Header from "./Header";
import Hero from "./Hero";
import PopularResidences from "./PopularResidences";
import Search from "./Search";
import WhyChooseUs from "./WhyChooseUs";

function App() {
  return (
    <>
      <div >
        <Header />
        <Hero />
        <Search/>
        <AboutSection />
        <WhyChooseUs />
        <PopularResidences />
      </div>
    </>
  );
}

export default App;
