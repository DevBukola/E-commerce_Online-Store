import { usePageTitle } from "../../hooks/usePageTitle";
import Hero from "./_partials/Hero";
import CategoryTiles from "./_partials/CategoryTiles";
import BestSelling from "./_partials/BestSelling";

function LandingPage() {
  usePageTitle("");

  return (
    <>
      <Hero />
      <CategoryTiles />
      <BestSelling />
    </>
  );
}

export default LandingPage;
