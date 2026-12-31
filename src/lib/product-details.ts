export type ProductDetails = {
  details: string;
  ingredients: string[];
  serves: string;
};

type Info = ProductDetails;

const infoById: Record<string, Info> = {
  "dreamy-pastel": {
    details:
      "Two tall tiers of light vanilla sponge, layered with fresh vanilla cream and finished in soft pastel buttercream. Delicate piped florals and a hand-painted palette make this the centrepiece of any big celebration.",
    ingredients: [
      "Vanilla sponge (flour, sugar, free-range eggs, butter)",
      "Vanilla bean buttercream (butter, icing sugar, vanilla)",
      "Fresh whipped cream",
      "White chocolate",
      "Natural food colours",
    ],
    serves: "20–24 slices",
  },
  "vintage-berry": {
    details:
      "A classic vintage finish. Soft vanilla layers are filled with berry compote, then wrapped in buttercream and finished with hand-piped rosettes and a touch of edible gold leaf.",
    ingredients: [
      "Vanilla sponge (flour, sugar, free-range eggs, butter)",
      "Berry compote (strawberries, raspberries, sugar)",
      "Buttercream (butter, icing sugar, vanilla)",
      "Edible gold leaf",
    ],
    serves: "10–12 slices",
  },
  "golden-noir": {
    details:
      "Rich dark chocolate sponge with silky dark chocolate ganache, dusted with edible gold. A dramatic black and gold design that steals the room.",
    ingredients: [
      "Dark chocolate sponge (flour, sugar, eggs, cocoa)",
      "Dark chocolate ganache (dark chocolate, double cream)",
      "Edible gold dust",
      "Cocoa butter food colour",
    ],
    serves: "10–12 slices",
  },
  "customize-buttercream": {
    details:
      "Two layers of your chosen sponge, filled and coated in silky buttercream. Pick your flavour, colour, and message — every edge is finished by hand in our kitchen.",
    ingredients: [
      "Sponge of your choice (flour, sugar, free-range eggs, butter)",
      "Buttercream (butter, icing sugar, vanilla)",
      "Natural food colours",
      "Edible sugar message",
    ],
    serves: "12–16 slices",
  },
  "wedding-elegance": {
    details:
      "Three tiers of hand-piped detail, finished with fresh seasonal flowers. Each tier can be a different flavour, so every guest finds a favourite.",
    ingredients: [
      "Sponge tiers (flour, sugar, free-range eggs, butter)",
      "Swiss buttercream (egg white, sugar, butter)",
      "Fruit curd fillings",
      "Fresh seasonal flowers (decor only, not edible)",
    ],
    serves: "60–80 slices",
  },
  "cupcake-box-12": {
    details:
      "Twelve cupcakes with tall buttercream swirls in assorted flavours — vanilla, chocolate, red velvet, and lemon. Packed in a gift-ready box.",
    ingredients: [
      "Vanilla, chocolate, red velvet and lemon sponge",
      "Buttercream (butter, icing sugar)",
      "Cocoa and natural colours",
      "Sugar pearls",
    ],
    serves: "12 cupcakes",
  },
  "red-velvet-cloud": {
    details:
      "Moist red velvet layers with tangy cream cheese frosting, topped with a cloud of white chocolate shavings. Soft, rich, and balanced.",
    ingredients: [
      "Red velvet sponge (flour, sugar, eggs, buttermilk, cocoa)",
      "Cream cheese frosting (cream cheese, butter, icing sugar)",
      "White chocolate shavings",
    ],
    serves: "10–12 slices",
  },
  "butterfly-cascade": {
    details:
      "Light vanilla sponge with berry filling, wrapped in silky buttercream and finished with hand-crafted sugar butterflies cascading down the side.",
    ingredients: [
      "Vanilla sponge (flour, sugar, free-range eggs, butter)",
      "Berry filling (mixed berries, sugar)",
      "Buttercream (butter, icing sugar, vanilla)",
      "Hand-made sugar butterflies",
    ],
    serves: "16–20 slices",
  },
  "rainbow-pop": {
    details:
      "Six bright rainbow layers with funfetti sponge and vanilla buttercream. A pop of colour in every slice — a big hit with kids.",
    ingredients: [
      "Funfetti sponge (flour, sugar, eggs, butter, sprinkles)",
      "Vanilla buttercream (butter, icing sugar, vanilla)",
      "Natural rainbow food colours",
    ],
    serves: "14–18 slices",
  },
  "vanilla-recipe-book": {
    details:
      "A hardback collection of our founder's favourite vanilla cake recipes, with baking tips and decorating guides. A perfect gift for home bakers.",
    ingredients: ["Hardback book, 120 pages", "Printed in the UK"],
    serves: "Gift book",
  },
  "box-random-mix": {
    details:
      "A surprise box of six mini cakes in assorted flavours, packed fresh on the day of delivery. Ideal for gifting or trying something new.",
    ingredients: [
      "Assorted mini sponges (flour, sugar, eggs, butter)",
      "Buttercream (butter, icing sugar, vanilla)",
      "Fresh fruit fillings",
    ],
    serves: "6 mini cakes",
  },
  "vintage-bow-heart": {
    details:
      "A heart-shaped vintage cake with soft pastel piping and a delicate hand-piped bow, finished with sugar pearls. Romantic and elegant.",
    ingredients: [
      "Vanilla sponge (flour, sugar, free-range eggs, butter)",
      "Buttercream (butter, icing sugar, vanilla)",
      "Raspberry filling",
      "Edible sugar pearls",
    ],
    serves: "12–16 slices",
  },
};

const fallbackInfo: Info = {
  details: "Handcrafted to order in our kitchen with the finest ingredients.",
  ingredients: ["Flour", "Sugar", "Free-range eggs", "Butter", "Vanilla"],
  serves: "Varies by size",
};

export function getProductDetails(productId: string): ProductDetails {
  return infoById[productId] ?? fallbackInfo;
}
