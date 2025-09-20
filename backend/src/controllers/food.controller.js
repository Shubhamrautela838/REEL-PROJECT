const foodModel = require('../models/food.model');
const uploadToCloudinary = require('../services/storage.service');


async function createFood(req, res) {
    const fileUploadResult = await uploadToCloudinary(req.file && req.file.path);

    const foodItem = await foodModel.create({
        name: req.body.name,
        description: req.body.description,
        video: fileUploadResult.url,
        foodPartner: req.foodPartner._id
        
    })

    res.status(201).json({
        message: "food created successfully",
        food: foodItem
    })

}

async function getFoodItems(req, res) {
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message: "Food items fetched successfully",
        foodItems
    })
}


module.exports = {
    createFood,
    getFoodItems,
   
}