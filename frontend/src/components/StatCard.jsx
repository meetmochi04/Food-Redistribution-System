function StatCard({ title, value }) {

return (

<div
className="card"
style={{
width: "250px",
textAlign: "center"
}}
>

<h3>{title}</h3>

<h1>{value}</h1>

</div>

);

}

export default StatCard;