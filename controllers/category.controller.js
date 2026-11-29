const Category = require('../models/Category')
const Restaurant = require('../models/Restaurant')
const User = require('../models/User')

async function getCategory(req,res){
    try {
        const oneCategory = await Category.findById(req.params.categoryID)
        if (oneCategory === false) {
            return res.status(404).json({ message: "Category not found." })
        }
        const oneRestaurant = await Restaurant.find({ restaurant: req.params.restaurantID })
        res.status(200).json({ restaurant: oneRestaurant })
    } catch (err) {
        console.log(err)
    }
}

async function createCategory(req,res){
    try {
        if (req.user.role != 'admin')
        {return res.status(401).json({message: "You cannot perform this action."})}
        {
        const createdCategory = await Category.create({
            category: req.body.category,
        })
        res.status(200).json(createdCategory)}
    } catch (err) {
        console.log(err)
    }
}

async function editCategory(req,res){
    
    try {
        if (req.user.role != 'admin')
        {return res.status(401).json({message: "You cannot perform this action."})}
        const updatedCategory = await Category.findByIdAndUpdate(req.params.categoryID, req.body, {returnDocument: 'after'})
        res.status(200).json(updatedCategory)
    } catch (err) {
        console.log(err)
    }
}

async function deleteCategory(req,res){
    try {
        if (req.user.role != 'admin')
        {return res.status(401).json({message: "You cannot perform this action."})}
        const deletedCategory = await Category.findByIdAndDelete(req.params.categoryID)
        console.log(req.user._id)
        res.status(204).json(deletedCategory)
    }
    catch (err){
    console.log(err)
    res.status(403).json({message: "Category cannot be deleted."})}}

    module.exports = {
        getCategory,
        createCategory,
        editCategory,
        deleteCategory
    }