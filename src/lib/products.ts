export type Product = {
  id: string;
  name: string;
  price: number;
  category: "Celebration" | "Wedding" | "Birthday" | "Cupcakes" | "Desserts";
  occasion: string[];
  description: string;
  image: string;
  allergens: string[];
  available: boolean;
};

export const products: Product[] = [
  {
    id: "dreamy-pastel",
    name: "Dreamy Pastel Double Barrel",
    price: 240,
    category: "Celebration",
    occasion: ["Birthday", "Celebration"],
    description:
      "A stunning double barrel cake with soft pastel tones, delicate floral details, and a light vanilla sponge layered with fresh cream.",
    image: "/cakes/dreamy-pastel.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "vintage-berry",
    name: "Vintage Berry",
    price: 60,
    category: "Celebration",
    occasion: ["Birthday", "Anniversary"],
    description:
      "Classic vintage-style cake with berry compote, buttercream rosettes, and a touch of gold leaf. Available in multiple sizes.",
    image: "/cakes/vintage-berry.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "golden-noir",
    name: "Golden Noir",
    price: 58,
    category: "Celebration",
    occasion: ["Birthday", "Celebration"],
    description:
      "Rich dark chocolate sponge with gold-dusted ganache and a dramatic black and gold finish. A showstopper for any event.",
    image: "/cakes/golden-noir.jpg",
    allergens: ["Gluten", "Dairy", "Eggs", "Soy"],
    available: true,
  },
  {
    id: "customize-buttercream",
    name: "Customize Your Cake (2 Layers Buttercream)",
    price: 80,
    category: "Birthday",
    occasion: ["Birthday", "Celebration", "Custom"],
    description:
      "A customizable two-layer buttercream cake. Choose your flavor, color, and message. Perfect for birthdays and small gatherings.",
    image: "/cakes/customize-buttercream.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "wedding-elegance",
    name: "Elegant Wedding Cake",
    price: 450,
    category: "Wedding",
    occasion: ["Wedding", "Anniversary"],
    description:
      "A three-tier elegant wedding cake with hand-piped details, fresh flowers, and your choice of flavors per tier.",
    image: "/cakes/wedding-elegance.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "cupcake-box-12",
    name: "Box of 12 Cupcakes",
    price: 36,
    category: "Cupcakes",
    occasion: ["Birthday", "Celebration", "Corporate"],
    description:
      "A dozen assorted cupcakes with buttercream swirls. Mix and match flavors including vanilla, chocolate, red velvet, and lemon.",
    image: "/cakes/cupcake-box.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "red-velvet-cloud",
    name: "Red Velvet Cloud",
    price: 75,
    category: "Celebration",
    occasion: ["Birthday", "Anniversary", "Celebration"],
    description:
      "Moist red velvet layers with cream cheese frosting, topped with a cloud of white chocolate shavings.",
    image: "/cakes/red-velvet.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "butterfly-cascade",
    name: "Butterfly Cascade",
    price: 180,
    category: "Celebration",
    occasion: ["Birthday", "Celebration"],
    description:
      "A beautiful cake adorned with hand-crafted sugar butterflies cascading down the sides. Vanilla sponge with berry filling.",
    image: "/cakes/butterfly-cascade.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "rainbow-pop",
    name: "Rainbow Pop Celebration",
    price: 95,
    category: "Birthday",
    occasion: ["Birthday", "Kids", "Celebration"],
    description:
      "Bright and colorful rainbow cake with funfetti layers and a pop of color on every slice. Kids love this one!",
    image: "/cakes/rainbow-pop.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "vanilla-recipe-book",
    name: "The Ultimate Vanilla Cake Recipe Book",
    price: 29.99,
    category: "Desserts",
    occasion: ["Gift"],
    description:
      "Our founder's personal collection of vanilla cake recipes, tips, and decorating techniques. A perfect gift for baking enthusiasts.",
    image: "/cakes/recipe-book.jpg",
    allergens: [],
    available: true,
  },
  {
    id: "box-random-mix",
    name: "Box of 6 Random Flavour Mix",
    price: 24.99,
    category: "Desserts",
    occasion: ["Gift", "Celebration"],
    description:
      "A surprise box of six mini cakes in assorted flavors. Perfect for gifting or trying something new.",
    image: "/cakes/random-mix.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
  {
    id: "vintage-bow-heart",
    name: "Vintage Bow Heart Cake",
    price: 120,
    category: "Celebration",
    occasion: ["Anniversary", "Valentine", "Celebration"],
    description:
      "A heart-shaped vintage cake with delicate bow details and soft pastel piping. Romantic and elegant.",
    image: "/cakes/vintage-bow.jpg",
    allergens: ["Gluten", "Dairy", "Eggs"],
    available: true,
  },
];

export const occasions = [
  "Birthday",
  "Wedding",
  "Anniversary",
  "Celebration",
  "Corporate",
  "Kids",
  "Valentine",
  "Gift",
];

export const categories = [
  "All",
  "Celebration",
  "Wedding",
  "Birthday",
  "Cupcakes",
  "Desserts",
];

const cakePhotos = [
  "/cakes/hero-cake-1.jpg",
  "/cakes/hero-cake-2.jpg",
  "/cakes/yellow-two-tier.jpg",
];

export function productImage(product: Product): string {
  const index = products.findIndex((p) => p.id === product.id);
  return cakePhotos[Math.max(index, 0) % cakePhotos.length];
}
