import { useNavigate } from "react-router-dom";

export default function Cooks() {

  const nav = useNavigate();

  const cooks = [
    {
      id:1,
      name:"Chef Ravi",
      skill:"South Indian",
      price:300,
      rating:4.8,
      exp:"5 yrs"
    },
    {
      id:2,
      name:"Chef Priya",
      skill:"North Indian",
      price:400,
      rating:4.9,
      exp:"7 yrs"
    }
  ];

  return (
    <div className="cooks">
      <h1>Available Cooks</h1>

      <div className="grid">
        {cooks.map((cook)=>(
          <div className="card glass" key={cook.id}>

            <h2>{cook.name}</h2>
            <p>🍽 {cook.skill}</p>
            <p>⭐ {cook.rating}</p>
            <p>🧑‍🍳 {cook.exp}</p>
            <p>💰 ₹{cook.price}/hr</p>

            <button onClick={()=>nav(`/book/${cook.id}`)}>
              Book Now
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}