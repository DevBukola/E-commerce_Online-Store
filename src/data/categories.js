// The product categories. `slug` matches the "category" field in products.json.
// `image` is the photo shown on the home page tile.
export const categories = [
  { slug: "shoes", label: "Shoes", image: "/product-images/shoe1.jpg" },
  { slug: "clothing", label: "Clothing", image: "/product-images/clothe4.jpg" },
  { slug: "perfume", label: "Perfume", image: "/product-images/perfume4.jpg" },
  { slug: "watches", label: "Watches", image: "/product-images/watch1.jpg" },
];

export function getCategoryLabel(slug) {
  const match = categories.find((category) => category.slug === slug);
  return match ? match.label : slug;
}
