const express=require("express");

const {
requestFood,
getRequests,
updateRequest
}=require("../controllers/requestController");

const router=express.Router();

router.post("/send",requestFood);

router.get("/all",getRequests);

router.put("/update/:id",updateRequest);

module.exports=router;