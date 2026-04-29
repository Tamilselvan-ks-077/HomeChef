import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  const [form,setForm] = useState({
    email:"",
    password:""
  });

  const submit = async () => {
    try{
      const res = await axios.post(
        "http://127.0.0.1:8000/login",
        form
      );

      localStorage.setItem("token",res.data.token);

      alert("Login Success");

      nav("/dashboard");

    }catch{
      alert("Login Failed");
    }
  };

  return (
    <div style={box}>
      <h2>Login</h2>

      <input placeholder="Email"
      onChange={(e)=>setForm({...form,email:e.target.value})}/>

      <input type="password" placeholder="Password"
      onChange={(e)=>setForm({...form,password:e.target.value})}/>

      <button onClick={submit}>Login</button>
    </div>
  );
}

const box = {
  width:"350px",
  margin:"50px auto",
  display:"flex",
  flexDirection:"column",
  gap:"12px",
  padding:"25px",
  borderRadius:"10px",
  boxShadow:"0 0 10px #ddd"
};