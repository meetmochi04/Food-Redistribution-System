const Request = require("../models/Request");


// Send Food Request
const requestFood = async (req, res) => {

try {

const { food, receiver } = req.body;

const request = await Request.create({
    food,
    receiver
});

res.status(201).json({
    message: "Food Request Sent Successfully",
    request
});

}
catch (error) {

res.status(500).json({
    message: error.message
});

}

};


// Get All Requests
const getRequests = async (req, res) => {

try {

const requests = await Request.find()
.populate("food")
.populate("receiver");

res.status(200).json(requests);

}
catch (error) {

res.status(500).json({
    message: error.message
});

}

};


// Accept / Reject Request
const updateRequest = async (req, res) => {

try {

const { status } = req.body;

const request = await Request.findByIdAndUpdate(
req.params.id,
{
    status
},
{
    new: true
}
);

if(!request){

return res.status(404).json({
message:"Request not found"
});

}

res.status(200).json({
message:"Request Updated Successfully",
request
});

}
catch(error){

res.status(500).json({
message:error.message
});

}

};


module.exports = {
requestFood,
getRequests,
updateRequest
};