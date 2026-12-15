import type { ImageAsset } from "@/types/travel";
import { img } from "./images";

/** Homepage "Experience India Differently" tiles. Each opens the trip planner with the interest preselected. */
export const homeExperiences: { title: string; text: string; href: string; image: ImageAsset }[] = [
  { title: "Palaces and heritage", text: "Forts, courtyards and the stories behind them.", href: "/plan-your-trip?interest=heritage", image: img("home-exp-heritage") },
  { title: "The Thar desert", text: "Dunes at dusk and nights beneath the stars.", href: "/plan-your-trip?interest=desert", image: img("home-exp-desert") },
  { title: "Wild India", text: "Safaris in the tiger forests of Ranthambore.", href: "/plan-your-trip?interest=wildlife", image: img("home-exp-wildlife") },
  { title: "Tables and kitchens", text: "Home cooking, spice markets and regional food.", href: "/plan-your-trip?interest=food", image: img("home-exp-culinary") },
];
