import Hero from "@/components/home/Hero";
import Mission from "@/components/home/Mission";
import FeaturedContent from "@/components/home/FeaturedContent";
import Categories from "@/components/home/Categories";
import Newsletter from "@/components/shared/Newsletter";
import LatestPodcasts from "@/components/home/LatestPodcasts";

export default function Home() {
  return (
    <>
      <Hero />
      <Mission />
      <Categories />
      <FeaturedContent />
      <LatestPodcasts />
      <Newsletter />
    </>
  );
}
