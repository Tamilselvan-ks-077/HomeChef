import { useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Book(){

  const {id} = useParams();

  const [form,setForm] = useState({
    booking_date:"",
    booking_time:"",
    address:""
  });

  const submit = async () => {

    const token = localStorage.getItem("token");

    try{

      const res = await axios.post(
        "http://127.0.0.1:8000/book",
        {
          cook_id:Number(id),
          booking_date:form.booking_date,
          booking_time:form.booking_time,
          address:form.address
        },
        {
          headers:{
            Authorization:"Bearer " + token
          }
        }
      );

      alert(res.data.message);

    }catch{
      alert("Booking Failed");
    }
  };

  return(
    <div className="form-box glass">
      <h2>Book Cook</h2>

      <input type="date"
      onChange={(e)=>setForm({...form,booking_date:e.target.value})}/>

      <input type="time"
      onChange={(e)=>setForm({...form,booking_time:e.target.value})}/>

      <input placeholder="Address"
      onChange={(e)=>setForm({...form,address:e.target.value})}/>

      <button onClick={submit}>
        Confirm Booking
      </button>
    </div>
  );
}