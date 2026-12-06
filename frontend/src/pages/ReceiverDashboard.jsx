import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ReceiverDashboard() {

const [foods, setFoods] = useState([]);
const [requests, setRequests] = useState([]);
const [search, setSearch] = useState("");
const [filter, setFilter] = useState("All");

const user = JSON.parse(
localStorage.getItem("user")
);

useEffect(() => {

fetchFoods();
fetchRequests();

}, []);

const fetchFoods = async () => {

try {

const res = await API.get("/food/all");

setFoods(res.data);

}
catch (error) {

console.log(error);

}

};

const fetchRequests = async () => {

try {

const res = await API.get("/request/all");

const myRequests = res.data.filter(
(item) => item.receiver?._id === user._id
);

setRequests(myRequests);

}
catch (error) {

console.log(error);

}

};

const requestFood = async (foodId) => {

try {

await API.post("/request/send", {

food: foodId,
receiver: user._id

});

alert("Food Request Sent");

fetchRequests();

}
catch (error) {

alert("Request Failed");

}

};

const filteredFoods = foods.filter((food) => {

const locationMatch =
food.location
.toLowerCase()
.includes(search.toLowerCase());

const typeMatch =
filter === "All"
? true
: food.foodType === filter;

return locationMatch && typeMatch;

});

return (

<div>

<Navbar />

<div className="container">

<h2 style={{ marginTop: "20px" }}>
Receiver Dashboard
</h2>

<input
className="input"
type="text"
placeholder="Search by Location"
value={search}
onChange={(e) =>
setSearch(e.target.value)
}
/>

<select
className="input"
value={filter}
onChange={(e) =>
setFilter(e.target.value)
}
>

<option value="All">
All Food
</option>

<option value="Veg">
Veg
</option>

<option value="Non-Veg">
Non-Veg
</option>

</select>

<h2>Available Food</h2>

{
filteredFoods.map((food) => (

<div
key={food._id}
className="card"
>

<h3>{food.foodName}</h3>

<p>
Quantity:
{" "}
{food.quantity}
</p>

<p>
Location:
{" "}
{food.location}
</p>

<p>
Type:
{" "}
{food.foodType}
</p>

<button
className="btn"
onClick={() =>
requestFood(food._id)
}
>

Request Food

</button>

</div>

))
}

<hr
style={{
margin:"20px 0"
}}
/>

<h2>My Requests</h2>

{
requests.map((request) => (

<div
key={request._id}
className="card"
>

<p>
Food:
{" "}
{request.food?.foodName}
</p>

<p>
Status:
{" "}
<b>
{request.status}
</b>
</p>

</div>

))
}

</div>

</div>

);

}

export default ReceiverDashboard;