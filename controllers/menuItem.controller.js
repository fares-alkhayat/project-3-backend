const MenuItems = require('../models/MenuItems')
const Restaurant = require('../models/Restaurant')

async function getAllDishes(req,res){
    try {
        const foundDishes = await MenuItems.find()
        res.status(200).json(foundDishes)
    }
    catch (err) {
        res.status(404).json({ message: "There are no dishes available for this restaurant."})
    }
}

async function getOneDish(req,res){
    try {
        const foundDish = await MenuItems.findById()
        res.status(200).json(foundDish)
    }
    catch (err) {
        res.status(404).json({ message: "The dish you are trying to locate cannot be found on the menu."})
    }
}

async function createDish(req,res){
    try {

        const regex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
        if (!regex.test(req.body.pictureUrl)) return res.status(400).json({ message: "Please enter a valid URL", });

        const createdDish = await MenuItems.create({
            dishName: req.body.dishName,
            pictureUrl: req.body.pictureUrl,
            price: req.body.price,
            restaurant: req.params.restaurantID,
        })
        console.log(req.user._id)
        res.status(200).json(createdDish)
    } catch(err) {
        console.log(err)
        res.status(400).json({message: "Dish cannot be created."})
    }
}

async function editDish(req,res){
    try {
        const foundDish = await MenuItems.findById(req.params.dishID)
        const restaurant = await Restaurant.findById(foundDish.restaurant)
        console.log(foundDish.restaurant)
        console.log(req.user._id)
        if (!restaurant.owner.equals(req.user._id)){
            return res.status(403).json({message: "You are not able to change this dish."})
        }

        const regex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
        if (!regex.test(req.body.pictureUrl)) return res.status(400).json({ message: "Please enter a valid URL", });

        const updatedDish = await MenuItems.findByIdAndUpdate(req.params.dishID,
        { text: req.body.text,
        price: req.body.price,
        restaurant: req.params.restaurantID,
        user: req.user._id
        },{new:true})
        console.log(req.user._id)
        res.status(200).json(updatedDish)
        } catch (err) {
        console.log(err)
}}

async function deleteDish(req,res)
{ try {
        const foundDish = await MenuItems.findById(req.params.dishID)
        const restaurant = await Restaurant.findById(foundDish.restaurant)
        console.log(foundDish.restaurant)
        console.log(req.user._id)
        if (!restaurant.owner.equals(req.user._id)){
            return res.status(403).json({message: "You are not able to delete this dish."})
        }

    const deletedDish = await MenuItems.findByIdAndDelete(req.params.dishID)
    console.log(req.user._id)
    res.sendStatus(204).json(deletedDish)}

    catch (err){
    console.log(err)
    res.status(403).json({message: "Dish cannot be deleted."})}}

    module.exports = {
        getAllDishes,
        getOneDish,
        createDish,
        editDish,
        deleteDish
    }