import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Login(){

const navigate = useNavigate();

const [formData,setFormData] = useState({

email:"",
password:""

});

const handleChange=(e)=>{

setFormData({

...formData,
[e.target.name]:e.target.value

});

};


const handleSubmit = async(e)=>{

e.preventDefault();

try{

const res = await API.post(
"/auth/login",
formData
);

localStorage.setItem(
"token",
res.data.token
);

localStorage.setItem(
"user",
JSON.stringify(res.data.user)
);

alert("Login Successful");

const role = res.data.user.role;

if(role==="donor"){

navigate("/donor");

}
else if(role==="receiver"){

navigate("/receiver");

}
else{

navigate("/admin");

}

}
catch(error){

alert("Invalid Email or Password");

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

<h2>Login</h2>

<form onSubmit={handleSubmit}>

<input
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
style={{
width:"100%",
margin:"10px 0"
}}
/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
style={{
width:"100%",
margin:"10px 0"
}}
/>

<button
type="submit"
style={{
width:"100%"
}}
>

Login

</button>

</form>

</div>

</div>

)

}

export default Login;