import { cafeImages } from './images';

export const pizzaSizes = [
  { id: 'medium', label: 'Medium 12-inch', shortLabel: 'Medium 12"' },
  { id: 'large', label: 'Large 15-inch', shortLabel: 'Large 15"' },
];

export const pizzaItems = [
  { id: 'hawaiian', name: 'Hawaiian', mediumPrice: 18.0, largePrice: 25.0 },
  { id: 'supreme', name: 'Supreme', mediumPrice: 20.0, largePrice: 30.0, featured: true },
  { id: 'meat-lovers', name: 'Meat Lovers', mediumPrice: 20.0, largePrice: 30.0 },
  {
    id: 'yiros-lamb-or-chicken',
    name: 'Yiros – Lamb or Chicken',
    mediumPrice: 20.0,
    largePrice: 30.0,
  },
  { id: 'seafood', name: 'Seafood', mediumPrice: 20.0, largePrice: 30.0 },
  { id: 'vegetarian', name: 'Vegetarian', mediumPrice: 20.0, largePrice: 30.0 },
  { id: 'chicken', name: 'Chicken', mediumPrice: 20.0, largePrice: 30.0 },
  {
    id: 'pizza-garlic-bread',
    name: 'Garlic Bread',
    mediumPrice: 3.0,
    largePrice: null,
    isSide: true,
    note: 'Available in single size alongside pizza orders',
  },
];

export const pizzaFamilyDeal = {
  heading: 'Feed the Family for $59',
  homeHeading: 'Pizza Night Just Got Better',
  price: 59,
  priceDisplay: '$59',
  includes: ['2 Large Pizzas', 'Garlic Bread', '1.2L Soft Drink'],
  hoursLabel: 'Wednesday–Sunday, 3:00 PM–7:00 PM',
  image: cafeImages.garlicBreadFeast,
};

export const pizzaHeroImage = cafeImages.supremePizza;
