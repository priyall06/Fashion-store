export default function Categories() {
  const categories = [
    { name: "Fashion 👗", color: "#ffb6c1" },
    { name: "Electronics 📱", color: "#add8e6" },
    { name: "Grocery 🥦", color: "#90ee90" },
    { name: "Beauty 💄", color: "#f7c8e0" },
    { name: "Home 🏠", color: "#ffe4b5" }
  ];

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.title}>Shop by Categories ✨</h2>

      <div style={styles.grid}>
        {categories.map((cat, index) => (
          <div key={index} style={{ ...styles.card, background: cat.color }}>
            <h3>{cat.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "40px",
    textAlign: "center"
  },
  title: {
    fontSize: "24px",
    marginBottom: "20px"
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "15px"
  },
  card: {
    width: "150px",
    padding: "20px",
    borderRadius: "15px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "0.3s"
  }
};