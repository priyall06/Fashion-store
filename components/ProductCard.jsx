export default function ProductCard({ name, price }) {
  return (
    <div style={styles.card}>
      <div style={styles.img}></div>
      <h3>{name}</h3>
      <p>₹{price}</p>
      <button style={styles.btn}>Buy</button>
    </div>
  );
}

const styles = {
  card: {
    width: "180px",
    padding: "10px",
    borderRadius: "12px",
    background: "#fff",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  img: {
    height: "100px",
    background: "#ffe6f0",
    borderRadius: "10px"
  },
  btn: {
    marginTop: "10px",
    padding: "5px 10px",
    border: "none",
    borderRadius: "10px",
    background: "#ff4d6d",
    color: "white"
  }
};