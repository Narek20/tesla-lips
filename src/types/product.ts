import { StaticImageData } from "next/image";

export interface Product {
  id: string;
  slug: string;
  name: string;
  model: "Model 3" | "Model Y" | "Model S" | "Model X";
  finish: "Carbon" | "Gloss Black" | "Matte Black";
  price: number;
  img: StaticImageData | string;
}
