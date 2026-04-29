import { useEffect,useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [data,setData] = useState({});

  useEffect(()=>{

    const token = localStorage.getItem("token");

    axios.get(
      "http://127.0.0.1:8000/dashboard",
      {
        headers:{
          Authorization:"Bearer "+token
        }
      }
    )
    .then(res=>setData(res.data))
    .catch(()=>alert("Unauthorized"));

  },[]);

  return (
    <div style={{padding:"40px"}}>
      <h1>Dashboard</h1>
      <div style={{
        padding:"20px",
        borderRadius:"10px",
        boxShadow:"0 0 10px #ddd"
      }}>
        <pre>{JSON.stringify(data,null,2)}</pre>
      </div>
    </div>
  );
}