const express=require("express");

const {
getUsers,
getFoods,
getRequests,
deleteUser
}=require("../controllers/adminController");

const router=express.Router();

router.get("/users",getUsers);

router.get("/foods",getFoods);

router.get("/requests",getRequests);

router.delete("/user/:id",deleteUser);

module.exports=router;