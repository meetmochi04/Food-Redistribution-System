const express = require("express");

const {
addFood,
getFoods,
getDonorFoods,
updateFood,
deleteFood
} = require("../controllers/foodController");

const router = express.Router();

router.post("/add",addFood);

router.get("/all",getFoods);

router.get("/donor/:id",getDonorFoods);

router.put("/update/:id",updateFood);

router.delete("/delete/:id",deleteFood);

module.exports = router;