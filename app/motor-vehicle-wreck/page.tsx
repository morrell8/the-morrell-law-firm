import MainSection from "@/app/components/motor-vehicle-wreck/main-section/page";
import AfterAnWreck from "@/app/components/motor-vehicle-wreck/after-an-wreck/page";
import BrianRobinson from "@/app/components/motor-vehicle-wreck/brian-robinson/page";
import CompensationYouMayBeEntitled from "@/app/components/motor-vehicle-wreck/compensation-you-may-be-entitled/page";
import DeborahLandin from "@/app/components/motor-vehicle-wreck/deborah-landin/page";
import Footer from "@/app/components/motor-vehicle-wreck/footer/page";
import LoveLikeVictor from "@/app/components/motor-vehicle-wreck/love-like-victor/page";
import Results from "@/app/components/motor-vehicle-wreck/results/page";
import Specialize from "@/app/components/motor-vehicle-wreck/specialize/page";
import ProtectingYourRights from "@/app/components/motor-vehicle-wreck/protecting-your-rights/page";
import AnAwardWinningLawFirm from "@/app/components/motor-vehicle-wreck/an-award-winning-law-firm/page";
import AwardsBadges from "@/app/components/motor-vehicle-wreck/awards-badges/page";

export default function MotorVehicleWreck() {
  return (
    <div>
      <MainSection />
      <AnAwardWinningLawFirm />
      <AwardsBadges />
      <Specialize />
      <ProtectingYourRights />
      <LoveLikeVictor />
      <CompensationYouMayBeEntitled />
      <DeborahLandin />
      <AfterAnWreck />
      <BrianRobinson />
      <Results />
      <Footer />
    </div>
  );
}