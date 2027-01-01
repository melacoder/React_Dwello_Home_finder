import AboutSection from "./AboutSection";
import Feadback from "./Feadback";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import PopularResidences from "./PopularResidences";
import Questions from "./Questions";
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
        <Feadback/>
        <Questions/>
        <Footer/>
      </div>
    </>
  );
}

export default App;
