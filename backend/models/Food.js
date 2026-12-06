const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({

foodName:{
type:String,
required:true
},

quantity:{
type:String,
required:true
},

location:{
type:String,
required:true
},

foodType:{
type:String,
required:true
},

donor:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

},
{
timestamps:true
});

module.exports = mongoose.model("Food",foodSchema);