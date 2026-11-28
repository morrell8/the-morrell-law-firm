// Components
import Top_Section from "./components/Top_Section";
import AwardsAndHonors from "./components/awards-and-honors";
import ClientStorySection from "./components/testimonial-section";
import PersonalInjuryServices from "./components/personal-injury-services";
import FaqSection from "./components/faq-section";
import PracticeAreas from "./components/practice-areas";
import TrackRecord from "./components/track-record-new";
import MissionStatement from "./components/mission-statement";
import GoogleMap from "./components/google-map";
import TruckAccidentSection from "./components/truck-accident-section";
import AwardsBadges from "./components/motor-vehicle-wreck/awards-badges/page";
import AwardsSection from "./components/awards";
import MainSection from "@/app/components/motor-vehicle-wreck/main-section/page";


export default function Homepage() {
  return (
    <div className="w-full h-fit">
      <MainSection />
      {/* <Top_Section /> */}
      <TruckAccidentSection />
      <ClientStorySection />
      {/* <AwardsAndHonors /> */}
      {/* <FaqSection /> */}
      <AwardsSection />
      <AwardsBadges />
      <PracticeAreas />
      <PersonalInjuryServices />
      <TrackRecord />
      <MissionStatement />
      <GoogleMap />
    </div>
  );
}
