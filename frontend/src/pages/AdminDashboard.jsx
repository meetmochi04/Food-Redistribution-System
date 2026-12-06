import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";

function AdminDashboard() {

const [users, setUsers] = useState([]);
const [foods, setFoods] = useState([]);
const [requests, setRequests] = useState([]);

useEffect(() => {

fetchData();

}, []);

const fetchData = async () => {

try {

const usersRes = await API.get("/admin/users");
const foodsRes = await API.get("/admin/foods");
const requestsRes = await API.get("/admin/requests");

setUsers(usersRes.data);
setFoods(foodsRes.data);
setRequests(requestsRes.data);

}
catch (error) {

console.log(error);

}

};

const deleteUser = async (id) => {

try {

await API.delete(`/admin/user/${id}`);

alert("User Deleted Successfully");

fetchData();

}
catch (error) {

alert("Delete Failed");

}

};

return (

<div>

<Navbar />

<div className="container">

<h1 style={{ marginTop: "20px" }}>
Admin Dashboard
</h1>

<div
style={{
display: "flex",
gap: "20px",
flexWrap: "wrap",
marginBottom: "20px"
}}
>

<StatCard
title="Total Users"
value={users.length}
/>

<StatCard
title="Food Donations"
value={foods.length}
/>

<StatCard
title="Food Requests"
value={requests.length}
/>

</div>

<h2>Users</h2>

{
users.map((user) => (

<div
key={user._id}
className="card"
>

<p>
<b>Name:</b> {user.name}
</p>

<p>
<b>Email:</b> {user.email}
</p>

<p>
<b>Role:</b> {user.role}
</p>

<button
className="btn"
onClick={() =>
deleteUser(user._id)
}
>

Delete User

</button>

</div>

))
}

<h2>Food Donations</h2>

{
foods.map((food) => (

<div
key={food._id}
className="card"
>

<p>
<b>Food:</b> {food.foodName}
</p>

<p>
<b>Quantity:</b> {food.quantity}
</p>

<p>
<b>Location:</b> {food.location}
</p>

<p>
<b>Type:</b> {food.foodType}
</p>

</div>

))
}

<h2>Food Requests</h2>

{
requests.map((request) => (

<div
key={request._id}
className="card"
>

<p>
<b>Food:</b>
{" "}
{request.food?.foodName}
</p>

<p>
<b>Receiver:</b>
{" "}
{request.receiver?.name}
</p>

<p>
<b>Status:</b>
{" "}
{request.status}
</p>

</div>

))
}

</div>

</div>

);

}

export default AdminDashboard;