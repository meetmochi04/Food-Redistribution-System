import { Link, useNavigate } from "react-router-dom";

function Navbar(){

const navigate = useNavigate();

const logout=()=>{

localStorage.removeItem("token");
localStorage.removeItem("user");

navigate("/login");

};

return(

<div className="navbar">

<h2>FoodShare</h2>

<div className="nav-links">

<Link to="/">Home</Link>

<Link to="/login">Login</Link>

<Link to="/register">Register</Link>

<button
onClick={logout}
className="btn"
>
Logout
</button>

</div>

</div>

)

}

export default Navbar;