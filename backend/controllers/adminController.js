const User = require("../models/User");
const Food = require("../models/Food");
const Request = require("../models/Request");


// Get all users
const getUsers = async(req,res)=>{

try{

const users = await User.find();

res.status(200).json(users);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};


// Get all foods
const getFoods = async(req,res)=>{

try{

const foods = await Food.find();

res.status(200).json(foods);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};


// Get all requests
const getRequests = async(req,res)=>{

try{

const requests = await Request.find()
.populate("food")
.populate("receiver");

res.status(200).json(requests);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};


// Delete user
const deleteUser = async(req,res)=>{

try{

await User.findByIdAndDelete(req.params.id);

res.status(200).json({
message:"User Deleted Successfully"
});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

module.exports={
getUsers,
getFoods,
getRequests,
deleteUser
};