/**
 * Photography. All images are CC0 1.0 (public domain) from the WordPress Photo
 * Directory – see /photo-credits.json in the project root for sources.
 * Static imports give Next.js intrinsic sizes and blur placeholders.
 */
import goldValuation from "../../public/images/gold-valuation.jpg";
import goldJewellery from "../../public/images/gold-jewellery.jpg";
import goldBangles from "../../public/images/gold-bangles.jpg";
import car from "../../public/images/car.jpg";
import scooter from "../../public/images/scooter.jpg";
import motorbike from "../../public/images/motorbike.jpg";
import marketStall from "../../public/images/market-stall.jpg";
import vegetableCart from "../../public/images/vegetable-cart.jpg";
import homeInterior from "../../public/images/home-interior.jpg";
import wedding from "../../public/images/wedding.jpg";
import notebook from "../../public/images/notebook.jpg";
import town from "../../public/images/town.jpg";

export const photos = {
  goldValuation: { src: goldValuation, alt: "A gold bracelet with a floral design held up for inspection at a jewellery counter" },
  goldJewellery: { src: goldJewellery, alt: "Traditional Indian gold necklaces and coin jewellery on display" },
  goldBangles: { src: goldBangles, alt: "Gold bangles and earrings hanging on a display stand" },
  car: { src: car, alt: "A silver hatchback parked on a residential street in India" },
  scooter: { src: scooter, alt: "A mint-green scooter parked on a city street" },
  motorbike: { src: motorbike, alt: "A motorcycle parked on a hillside road" },
  marketStall: { src: marketStall, alt: "Embroidered handbags hanging at a market stall" },
  vegetableCart: { src: vegetableCart, alt: "Fresh tomatoes piled on a vendor's cart" },
  homeInterior: { src: homeInterior, alt: "The bright ground-floor interior of a newly finished family home" },
  wedding: { src: wedding, alt: "A traditional wedding turban with pearl detailing" },
  notebook: { src: notebook, alt: "A notebook and pen on a desk" },
  town: { src: town, alt: "Aerial view of a busy market town with tiled roofs" },
} as const;

export type PhotoKey = keyof typeof photos;
