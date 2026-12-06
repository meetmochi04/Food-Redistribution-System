import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function DonorDashboard(){

const [foodData,setFoodData]=useState({
foodName:"",
quantity:"",
location:"",
foodType:""
});

const [requests,setRequests]=useState([]);

useEffect(()=>{

fetchRequests();

},[]);

const fetchRequests=async()=>{

try{

const res=await API.get("/request/all");

setRequests(res.data);

}
catch(error){

console.log(error);

}

};

const handleChange=(e)=>{

setFoodData({
...foodData,
[e.target.name]:e.target.value
});

};

const handleSubmit=async(e)=>{

e.preventDefault();

try{

await API.post("/food/add",foodData);

alert("Food Added Successfully");

setFoodData({
foodName:"",
quantity:"",
location:"",
foodType:""
});

}
catch(error){

alert("Error");

}

};

const updateStatus=async(id,status)=>{

try{

await API.put(
`/request/update/${id}`,
{
status
}
);

alert(`Request ${status}`);

fetchRequests();

}
catch(error){

alert("Update Failed");

}

};

return(

<div>

<Navbar/>

<div style={{padding:"20px"}}>

<h2>Donor Dashboard</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="foodName"
placeholder="Food Name"
value={foodData.foodName}
onChange={handleChange}
/>

<input
type="text"
name="quantity"
placeholder="Quantity"
value={foodData.quantity}
onChange={handleChange}
/>

<input
type="text"
name="location"
placeholder="Location"
value={foodData.location}
onChange={handleChange}
/>

<select
name="foodType"
value={foodData.foodType}
onChange={handleChange}
>

<option value="">Select Type</option>
<option value="Veg">Veg</option>
<option value="Non-Veg">Non-Veg</option>

</select>

<button type="submit">
Add Food
</button>

</form>

<hr />

<h2>Food Requests</h2>

{
requests.map((request)=>(

<div
key={request._id}
style={{
border:"1px solid gray",
padding:"10px",
marginBottom:"10px"
}}
>

<p>
Food:
{request.food?.foodName}
</p>

<p>
Receiver:
{request.receiver?.name}
</p>

<p>
Status:
{request.status}
</p>

<button
onClick={()=>
updateStatus(
request._id,
"Accepted"
)
}
>
Accept
</button>

<button
onClick={()=>
updateStatus(
request._id,
"Rejected"
)
}
>
Reject
</button>

</div>

))
}

</div>

</div>

)

}

export default DonorDashboard;