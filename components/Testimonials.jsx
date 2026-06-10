export default function Testimonials() {
  const reviews = [
    {
      name: "Aanya",
      text: "I love this store! Everything looks so aesthetic and cute 💖"
    },
    {
      name: "Rohan",
      text: "Super clean UI and smooth experience. Feels like a real shopping site 🔥"
    },
    {
      name: "Meera",
      text: "Products are adorable and the design is very modern ✨"
    }
  ];

  return (
    <div style={styles.wrapper}>
      <h2 style={styles.heading}>What Customers Say 💬</h2>

      <div style={styles.grid}>
        {reviews.map((r, index) => (
          <div key={index} style={styles.card}>
            <p style={styles.text}>"{r.text}"</p>
            <h4 style={styles.name}>- {r.name}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    padding: "40px",
    textAlign: "center",
    background: "#fffafc"
  },
  heading: {
    fontSize: "24px",
    marginBottom: "20px"
  },
  grid: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "20px"
  },
  card: {
    width: "250px",
    padding: "20px",
    borderRadius: "15px",
    background: "#fff",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    transition: "0.3s"
  },
  text: {
    fontStyle: "italic",
    color: "#555"
  },
  name: {
    marginTop: "10px",
    color: "#ff4d6d"
  }
};