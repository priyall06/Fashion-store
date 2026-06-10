import ProductCard from "../components/ProductCard";

export default function Shop() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1>Shop All Products 🛍️</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
        <ProductCard name="Lip Gloss" price="199" />
        <ProductCard name="Teddy Bag" price="499" />
        <ProductCard name="Skirt" price="899" />
      </div>
    </div>
  );
}