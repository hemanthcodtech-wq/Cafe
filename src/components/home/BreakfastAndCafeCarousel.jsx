import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { ArrowRight } from 'lucide-react';
import { cafeImages } from '../../data/images';
import SectionHeading from '../common/SectionHeading';
import ResponsiveImage from '../common/ResponsiveImage';
import RevealImage from '../animations/RevealImage';
import MagneticButton from '../animations/MagneticButton';

const breakfastHighlights = [
  { name: 'Bacon & Eggs on Toast', price: '$15.50' },
  { name: 'Big Country Breakfast', price: '$22.50' },
  { name: 'Smashed Avocado on Toast', price: '$17.50' },
  { name: 'Eggs Benedict', price: '$19.50' },
];

const cafeFavouriteSlides = [
  {
    title: 'Burgers',
    subtitle: 'Classic Beef, The Lot, Chicken & Veggie',
    image: cafeImages.lotBeefBurger,
    to: '/cafe-menu#burgers',
  },
  {
    title: 'Sandwiches',
    subtitle: 'Fresh sandwiches & golden toasties',
    image: cafeImages.sandwichesToasties,
    to: '/cafe-menu#sandwiches-toasties',
  },
  {
    title: 'Wraps',
    subtitle: 'Chicken Caesar, Southern, Sweet Chilli & Rolls',
    image: cafeImages.yirosWrap,
    to: '/cafe-menu#wraps-rolls',
  },
  {
    title: 'Schnitzel packs',
    subtitle: 'Chicken Parmigiana, Chicken & Beef Schnitzels',
    image: cafeImages.chickenParmigiana,
    to: '/cafe-menu#hot-meals-schnitzel',
  },
  {
    title: 'Pasta Menu',
    subtitle: 'Spaghetti Bolognese, Napolitana & Chicken Alfredo',
    image: cafeImages.creamyPenne,
    to: '/cafe-menu#pasta-menu',
  },
  {
    title: 'Indian Specials',
    subtitle: 'Butter Chicken, Tikka Masala, Rogan Josh, Vindaloo & Rice',
    image: cafeImages.tomatoCurry,
    to: '/cafe-menu#indian-specials',
  },
  {
    title: 'Seafood',
    subtitle: 'Fish & Chips, Calamari & Seafood Basket',
    image: cafeImages.fishAndChips,
    to: '/cafe-menu#fish-seafood',
  },
  {
    title: 'Yiros',
    subtitle: 'Chicken, Lamb & Mixed Yiros & AB packs',
    image: cafeImages.yirosWrap,
    to: '/cafe-menu#yiros-ab',
  },
  {
    title: 'Hot chips',
    subtitle: 'Golden chips, gravy, wedges & onion rings',
    image: cafeImages.fishAndChips,
    to: '/cafe-menu#hot-chips-sides',
  },
];

export default function BreakfastAndCafeCarousel() {
  return (
    <>
      {/* Section 7 — All Day Breakfast */}
      <section className="bg-[#F0EEE5] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
            <SectionHeading
              align="left"
              eyebrow="All Day Breakfast"
              title="A Delicious Start to Your Day"
              editorial
            />
            <p className="mt-4 font-body text-base leading-relaxed text-[#657068] sm:text-[17px]">
              Start your morning with freshly prepared breakfast favourites, satisfying
              country-style meals and a comforting cup of coffee.
            </p>

            <ul className="mt-7 divide-y divide-[#DCE2D8] rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] px-6 py-2">
              {breakfastHighlights.map((item) => (
                <li
                  key={item.name}
                  className="flex items-center justify-between gap-4 py-3.5 font-body"
                >
                  <span className="font-medium text-[#202923]">{item.name}</span>
                  <span className="font-semibold tabular-nums text-[#183D32]">{item.price}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <MagneticButton to="/breakfast" variant="primary">
                <span>Explore Breakfast Menu</span>
                <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
              </MagneticButton>
            </div>
          </div>

          <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
            <RevealImage
              variant="fade-right"
              className="mask-arch overflow-hidden border border-[#C6A15B]/45 aspect-[4/3]"
            >
              <ResponsiveImage
                image={cafeImages.bigCountryBreakfast}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealImage>
          </div>
        </div>
      </section>

      {/* Section 8 — Café Favourites Carousel */}
      <section className="paper-texture bg-[#FAF7F0] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Café Menu Highlights"
              title="Your Favourite Meals, Freshly Prepared"
              editorial
            />
            <MagneticButton to="/cafe-menu" variant="primary" className="self-start">
              <span>Explore Café Menu</span>
              <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
            </MagneticButton>
          </div>

          <div className="mt-10 min-w-0 w-full overflow-hidden" data-cursor="DRAG">
            <Swiper
              modules={[Navigation, Pagination]}
              spaceBetween={20}
              slidesPerView={1.15}
              navigation
              pagination={{ clickable: true }}
              breakpoints={{
                640: { slidesPerView: 2.15 },
                1024: { slidesPerView: 3.25 },
                1280: { slidesPerView: 3.5 },
              }}
              className="!pb-12"
            >
              {cafeFavouriteSlides.map((slide) => (
                <SwiperSlide key={slide.title}>
                  <Link
                    to={slide.to}
                    className="group block overflow-hidden rounded-3xl border border-[#DCE2D8] bg-[#FFFFFF] transition-all duration-300 hover:border-[#C6A15B]"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <ResponsiveImage
                        image={slide.image}
                        alt={slide.title}
                        sizes="(max-width: 640px) 85vw, 30vw"
                        imgClassName="transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-[#183D32]">
                          {slide.title}
                        </h3>
                        <ArrowRight className="h-4 w-4 text-[#C6A15B] transition-transform group-hover:translate-x-1" />
                      </div>
                      <p className="mt-1.5 font-body text-sm text-[#657068]">{slide.subtitle}</p>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>
    </>
  );
}
