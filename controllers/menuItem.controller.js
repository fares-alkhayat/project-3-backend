const MenuItems = require('../models/MenuItems')
const Restaurant = require('../models/Restaurant')
async function getAllDishes(req, res) {
    try {
        const foundDishes = await MenuItems.find()
        res.status(200).json(foundDishes)
    }
    catch (err) {
        res.status(404).json({ message: "There are no dishes available for this restaurant." })
    }
}

async function getOneDish(req, res) {
    try {
        const foundDish = await MenuItems.findById(req.params.menuItemID)
        res.status(200).json(foundDish)
    }
    catch (err) {
        res.status(404).json({ message: "The dish you are trying to locate cannot be found on the menu." })
    }
}

async function createDish(req, res) {
    try {
        const regex = /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi
        if (!regex.test(req.body.pictureUrl)) return res.status(400).json({ message: "Please enter a valid URL", });
        const createdDish = await MenuItems.create({
            dishName: req.body.dishName,
            pictureUrl: req.body.pictureUrl,
            price: req.body.price,
            restaurant: req.params.restaurantID
        })
        res.status(200).json(createdDish)
    } catch (err) {
        console.log(err)
        res.status(400).json({ message: "Dish cannot be created." })
    }
}

async function editDish(req, res) {
    try {
        const foundDish = await MenuItems.findById(req.params.menuItemID)
        const findRestaurant = await Restaurant.findOne({ owner: req.user._id })
        if (!foundDish.restaurant.equals(findRestaurant._id)) {
            return res.status(403).json({ message: "You are not able to change this dish." })
        }
        if (!foundDish) {
            return res.status(403).json({ message: "You are not able to change this dish." })

        }
        const { dishName, pictureUrl, price } = req.body
        const regex = /[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi
        if (!regex.test(pictureUrl)) return res.status(400).json({ message: "Please enter a valid URL", });

        const updatedDish = await MenuItems.findByIdAndUpdate(req.params.menuItemID,
            {
                dishName,
                pictureUrl,
                restaurant: req.params.restaurantID,
                price,
            }, { returnDocument: "after", runValidators: true })
        res.status(200).json(updatedDish)
    } catch (err) {
        console.log(err)
    }
}

async function deleteDish(req, res) {
    try {
        const foundDish = await MenuItems.findById(req.params.menuItemID)
        const findRestaurant = await Restaurant.findOne({ owner: req.user._id })
        if (!foundDish.restaurant.equals(findRestaurant._id)) {
            return res.status(403).json({ message: "You are not able to change this dish." })
        }
        if (!foundDish) {
            return res.status(403).json({ message: "You are not able to change this dish." })

        }
        await MenuItems.findByIdAndDelete(req.params.menuItemID)
        console.log(req.user._id)
        res.sendStatus(204)

    }

    catch (err) {
        console.log(err)
        res.status(403).json({ message: "Dish cannot be deleted." })
    }
}

module.exports = {
    getAllDishes,
    getOneDish,
    createDish,
    editDish,
    deleteDish
}