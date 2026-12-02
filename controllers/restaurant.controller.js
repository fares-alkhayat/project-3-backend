const Restaurant = require('../models/Restaurant')
const Review = require('../models/Review')
const MenuItem = require('../models/MenuItems')
const Category = require('../models/Category')
async function createRestaurant(req, res) {
    try {
        const { restaurantName, pictureUrl, location, category } = req.body
        if (!restaurantName || !pictureUrl || !location) return res.status(400).json({ message: "Username , location and pictire URL are required.", });
        if (restaurantName.length < 4 || restaurantName.length > 25) return res.status(400).json({ message: "The restaurant name must be between 5 and 25 characters", });
        const regex = /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi

        if (!regex.test(pictureUrl)) return res.status(400).json({ message: "Please enter a valid URL", });
        const newRestaurant = await Restaurant.create({
            restaurantName,
            pictureUrl,
            location,
            category,
            owner: req.user._id
        });
        res.status(201).json(newRestaurant)

    } catch (err) {
        console.log(err)
    }
}

async function getAllRestaurants(req, res) {
    try {
        const allRestaurants = await Restaurant.find({ isApproved: true })
        res.status(200).json(allRestaurants)
    } catch (err) {
        console.log(err)
    }
}

async function getOneRestaurant(req, res) {
    try {
        const oneRestaurant = await Restaurant.findById(req.params.restaurantID).populate("owner")
        if (!oneRestaurant || oneRestaurant.isApproved === false) {
            return res.status(404).json({ message: "restaurant not found" })
        }
        const reviews = await Review.find({ restaurant: req.params.restaurantID }).populate("user")
        const menu = await MenuItem.find({ restaurant: req.params.restaurantID })
        res.status(200).json({ restaurant: oneRestaurant, reviews: reviews, menu: menu })
    } catch (err) {
        console.log(err)
    }

}

async function editResturant(req, res) {
    try {
        const foundRestaurant = await Restaurant.findById(req.params.restaurantID)
        if (!foundRestaurant) {
            return res.status(404).json({ message: "Restaurant does not exist" })
        }
        if (!foundRestaurant.owner.equals(req.user._id)) {
            return res.status(403).json({ message: "Restaurant is not yours" })
        }
        const { restaurantName, pictureUrl, location, category } = req.body
        if (!restaurantName || !pictureUrl || !location) return res.status(400).json({ message: "Username , location and pictire URL are required.", });
        const regex = /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi
        if (!regex.test(pictureUrl)) return res.status(400).json({ message: "Please enter a valid URL", });
        const editedRestaurant = await Restaurant.findByIdAndUpdate(req.params.restaurantID, {
            restaurantName,
            pictureUrl,
            location,
            category
        },
            { returnDocument: "after", runValidators: true })
        res.status(200).json(editedRestaurant)
    } catch (err) {
        console.log(err)
    }
}

async function deleteRestaurant(req, res) {
    try {
        const foundRestaurant = await Restaurant.findById(req.params.restaurantID)
        if (!foundRestaurant) {
            return res.status(404).json({ message: "Restaurant does not exist" })
        }
        if (!foundRestaurant.owner.equals(req.user._id)) {
            return res.status(403).json({ message: "Restaurant is not yours" })
        }
        await Restaurant.findByIdAndDelete(req.params.restaurantID)
        await Review.deleteMany({ restaurant: req.params.restaurantID })
        await MenuItem.deleteMany({ resturant: req.params.restaurantID })
        res.sendStatus(204)
    } catch (err) {
        console.log(err)

    }
}

async function getCategories(req, res) {
    try {
        const allCategories = await Category.find()
        res.status(200).json(allCategories)
    } catch (err) {
        console.log(err)
    }
}
module.exports = {
    createRestaurant,
    getAllRestaurants,
    getOneRestaurant,
    editResturant,
    deleteRestaurant,
    getCategories
}