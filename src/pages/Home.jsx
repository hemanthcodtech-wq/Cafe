import SEO from '../components/common/SEO';
import PageTransition from '../components/animations/PageTransition';
import HeroSection from '../components/home/HeroSection';
import FeaturedShowcase from '../components/home/FeaturedShowcase';
import StoryAndCategories from '../components/home/StoryAndCategories';
import BreakfastAndCafeCarousel from '../components/home/BreakfastAndCafeCarousel';
import PizzaBannerAndBakery from '../components/home/PizzaBannerAndBakery';
import CoffeeAndPromise from '../components/home/CoffeeAndPromise';
import CumminsAndGallery from '../components/home/CumminsAndGallery';
import FaqFindUsCta from '../components/home/FaqFindUsCta';

export default function Home() {
  return (
    <PageTransition>
      <SEO
        title="Cummins Corner Café | Breakfast, Coffee, Pizza & Takeaway in Cummins SA"
        description="Visit Cummins Corner Café at 62 Bruce Terrace, Cummins SA. Enjoy all day breakfast, burgers, bakery favourites, coffee, hot meals and freshly made pizzas."
        path="/"
        breadcrumbs={[{ name: 'Home', path: '/' }]}
      />
      <HeroSection />
      <FeaturedShowcase />
      <StoryAndCategories />
      <BreakfastAndCafeCarousel />
      <PizzaBannerAndBakery />
      <CoffeeAndPromise />
      <CumminsAndGallery />
      <FaqFindUsCta />
    </PageTransition>
  );
}
