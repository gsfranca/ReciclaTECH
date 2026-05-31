import HomeTop from "./components/pages/HomeTop/page";
import OurGoals from "./components/pages/OurGoals/page";
import HowToHelp from "./components/pages/HowToHelp/page";
import Footer from "./components/footer/page";

export default function Home() {
  return (
    <div>
      <HomeTop />
      <OurGoals />
      <HowToHelp />
      <Footer />
    </div>
  );
}
