import { Product } from "@/src/types/product";
import model3CarbonLip from "@/src/assets/model-3-front-lip.png";
import modelYDiffuser from "@/src/assets/model-y-diffuser.png";
import modelYSpoiler from "@/src/assets/model-y-carbon-spoiler.png";
import modelSSideSkits from "@/src/assets/model-s-side-skirt.png";

export const products: Product[] = [
  {
    id: "1",
    slug: "model-3-carbon-front-lip",
    name: "Model 3 – Carbon Front Lip",
    model: "Model 3",
    finish: "Carbon",
    price: 349,
    img: model3CarbonLip,
  },
  {
    id: "2",
    slug: "model-y-gloss-diffuser",
    name: "Model Y – Gloss Black Rear Diffuser",
    model: "Model Y",
    finish: "Gloss Black",
    price: 399,
    img: modelYDiffuser,
  },
  {
    id: "3",
    slug: "model-s-side-skirts",
    name: "Model S – Matte Side Skirts",
    model: "Model S",
    finish: "Matte Black",
    price: 429,
    img: modelSSideSkits,
  },
  {
    id: "4",
    slug: "model-y-carbon-spoiler",
    name: "Model Y – Carbon Spoiler",
    model: "Model Y",
    finish: "Carbon",
    price: 299,
    img: modelYSpoiler,
  },
];
