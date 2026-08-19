import { IMAGES } from "./images";

export type Product = {
  id: string;
  name: string;
  material: string;
  price: number;
  img: string;
};

// Demo catalog — placeholder names, materials and prices. Swap the images
// and real pricing once Niani Studio's own product photography is ready.
export const PRODUCTS: Product[] = [
  {
    id: "reflection",
    name: "Reflection",
    material: "მინა და ოქრო",
    price: 890,
    img: IMAGES.reflectiveBoard,
  },
  {
    id: "monument",
    name: "Monument",
    material: "ბაღის სტილი, XXL",
    price: 1450,
    img: IMAGES.checkerboard,
  },
  {
    id: "monarch",
    name: "Monarch",
    material: "მარმარილო",
    price: 650,
    img: IMAGES.greyKing,
  },
  {
    id: "heritage",
    name: "Heritage",
    material: "ხე, კლასიკური",
    price: 480,
    img: IMAGES.woodenBoard,
  },
  {
    id: "emerald",
    name: "Emerald",
    material: "მარმარილო, აქცენტით",
    price: 720,
    img: IMAGES.marbleTable,
  },
  {
    id: "crystal",
    name: "Crystal",
    material: "გამჭვირვალე მინა",
    price: 980,
    img: IMAGES.glassChess,
  },
];
