import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Register(){

const [formData,setFormData]=useState({

name:"",
email:"",
password:"",
role:"receiver"

});

const handleChange=(e)=>{

setFormData({

...formData,
[e.target.name]:e.target.value

});

};


const handleSubmit=async(e)=>{

e.preventDefault();

try{

const res=await API.post(
"/auth/register",
formData
);

alert(res.data.message);

}
catch(error){

console.log("FULL ERROR:", error);

if(error.response){
console.log("SERVER RESPONSE:", error.response.data);
}
else{
console.log("NO RESPONSE FROM SERVER");
}

alert(error.message);

}

};


return(

<div>

<Navbar/>

<div
style={{
width:"350px",
margin:"50px auto",
padding:"20px",
border:"1px solid gray"
}}
>

<h2>Register</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Name"
onChange={handleChange}
style={{width:"100%",margin:"10px 0"}}
/>

<input
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
style={{width:"100%",margin:"10px 0"}}
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
style={{width:"100%",margin:"10px 0"}}
/>

<select
name="role"
onChange={handleChange}
style={{width:"100%",margin:"10px 0"}}
>

<option value="receiver">
Receiver
</option>

<option value="donor">
Donor
</option>

</select>

<button
type="submit"
style={{
width:"100%"
}}
>

Register

</button>

</form>

</div>

</div>

)

}

export default Register;