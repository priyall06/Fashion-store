import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ProductCard from "../components/ProductCard";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <Hero />

      {/* CATEGORIES */}
      <Categories />

      <Testimonials />

      {/* TRENDING PRODUCTS */}
      <h2 style={styles.heading}>🔥 Trending Products</h2>

      <div style={styles.grid}>
        <ProductCard name="Pink Hoodie" price="799" />
        <ProductCard name="Aesthetic Bag" price="599" />
        <ProductCard name="Cute Sneakers" price="1299" />
        <ProductCard name="Phone Case" price="299" />
      </div>

    </div>
  );
}

const styles = {
  heading: {
    textAlign: "center",
    marginTop: "30px",
    fontSize: "24px"
  },

  grid: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px",
    padding: "20px"
  }
};