import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form,setForm] = useState({
    name:"",
    phone:"",
    email:"",
    password:""
  });

  const submit = async () => {
    try{
      const res = await axios.post(
        "http://127.0.0.1:8000/register",
        form
      );
      alert(res.data.message);
    }catch{
      alert("Register Failed");
    }
  };

  return (
    <div style={box}>
      <h2>Create Account</h2>

      <input placeholder="Name"
      onChange={(e)=>setForm({...form,name:e.target.value})}/>

      <input placeholder="Phone"
      onChange={(e)=>setForm({...form,phone:e.target.value})}/>

      <input placeholder="Email"
      onChange={(e)=>setForm({...form,email:e.target.value})}/>

      <input type="password" placeholder="Password"
      onChange={(e)=>setForm({...form,password:e.target.value})}/>

      <button onClick={submit}>Register</button>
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