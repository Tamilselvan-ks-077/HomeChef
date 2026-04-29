import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{
      padding:"60px",
      textAlign:"center"
    }}>
      <h1>🍳 CookerBook</h1>
      <h2>Fresh Food At Your Home</h2>
      <p>Book trusted cooks instantly.</p>

      <Link to="/cooks">
        <button style={{
          padding:"12px 25px",
          marginTop:"20px",
          fontSize:"18px"
        }}>
          Browse Cooks
        </button>
      </Link>
    </div>
  );
}