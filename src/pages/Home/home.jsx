import HeroSection from "../../components/home/HeroSection";
import CareerCategoriesSection from "../../components/home/CareerCategoriesSection";
import JourneySection from "../../components/home/JourneySection";
import PopularCareers from "../../components/home/PopularCareers";
import RoadmapSection from "../../components/home/RoadmapSection";
import WhyCareerSproutSection from "../../components/home/WhyCareerSproutSection";
import FinalCTASection from "../../components/home/FinalCTASection";



function Home() {
  return (
    <main className="overflow-hidden">
      <HeroSection />
        <CareerCategoriesSection />
        <JourneySection />
        <PopularCareers />
        <RoadmapSection />
        <WhyCareerSproutSection />
        <FinalCTASection />
      </main>
  );
}

export default Home;