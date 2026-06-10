export default function Hero() {
  return (
    <div style={styles.hero}>
      <h1>Welcome to CuteStore 🛍️</h1>
      <p>Your aesthetic shopping destination</p>

      <a href="/shop">
        <button style={styles.btn}>Shop Now</button>
      </a>
    </div>
  );
}

const styles = {
  hero: {
    textAlign: "center",
    padding: "80px",
    background: "linear-gradient(#ffe6f0, #fff)"
  },
  btn: {
    padding: "10px 20px",
    background: "#ff4d6d",
    color: "white",
    border: "none",
    borderRadius: "20px",
    cursor: "pointer"
  }
};