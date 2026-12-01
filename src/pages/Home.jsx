import Hero from "../components/home/Hero";
import HomeClientsMarquee from "../components/home/HomeClientsMarquee";
import HomeAboutGlimpse from "../components/home/HomeAboutGlimpse";
import HomeServicesGlimpse from "../components/home/HomeServicesGlimpse";
import HomeGalleryGlimpse from "../components/home/HomeGalleryGlimpse";
import HomeTestimonialsGlimpse from "../components/home/HomeTestimonialsGlimpse";
import HomeCTA from "../components/home/HomeCTA";

export default function Home() {
  return (
    <main>
      <Hero />
      <HomeClientsMarquee />
      <HomeAboutGlimpse />
      <HomeServicesGlimpse />
      <HomeGalleryGlimpse />
      <HomeTestimonialsGlimpse />
      <HomeCTA />
    </main>
  );
}
