import MainCta from "@/components/main/main-cta";
import MainDeveloper from "@/components/main/main-developer";
import MainFeature from "@/components/main/main-feature";
import MainHero from "@/components/main/main-hero";
import MainType from "@/components/main/main-type";

export default function Home() {
  return (
    <>
      <MainHero />
      <MainType />
      <MainFeature />
      <MainDeveloper />
      <MainCta />
    </>
  );
}
