const Food = require("../models/Food");

const addFood = async(req,res)=>{

try{

const {
foodName,
quantity,
location,
foodType,
donor
} = req.body;

const food = await Food.create({
foodName,
quantity,
location,
foodType,
donor
});

res.status(201).json({
message:"Food Added Successfully",
food
});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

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

const getDonorFoods = async(req,res)=>{

try{

const foods = await Food.find({
donor:req.params.id
});

res.status(200).json(foods);

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

const updateFood = async(req,res)=>{

try{

const food = await Food.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.status(200).json({
message:"Food Updated Successfully",
food
});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

const deleteFood = async(req,res)=>{

try{

await Food.findByIdAndDelete(
req.params.id
);

res.status(200).json({
message:"Food Deleted Successfully"
});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};

module.exports = {
addFood,
getFoods,
getDonorFoods,
updateFood,
deleteFood
};