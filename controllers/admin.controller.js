const User = require('../models/User')
const Restaurant = require('../models/Restaurant')

async function getAllRestaurants(req, res) {
    try {
        const allRestaurants = await Restaurant.find().populate("owner")
        res.status(200).json(allRestaurants)
    } catch (err) {
        console.log(err)
    }
}

async function getAllUsers(req, res) {
    try {
        const allUsers = await User.find()
        res.status(200).json(allUsers)
        console.log(allUsers)
    } catch (err) {
        console.log(err)
    }
}

async function approveRestaurant(req, res) {
    try {
        const foundRestaurant = await Restaurant.findById(req.params.restaurantID)
        if (!foundRestaurant) {
            return res.status(404).json({ message: "restaurant does not exist" })
        }
        if (foundRestaurant.isApproved === true) {
            return res.status(409).json({ message: "restaurant is already approved" })
        }
        const approvedRestaurant = await Restaurant.findByIdAndUpdate(req.params.restaurantID, { isApproved: true },
            { returnDocument: "after" })
        res.status(200).json(approvedRestaurant)
    }
    catch (err) { console.log(err) }
}

async function dissApproveRestaurant(req, res) {
    try {
        const foundRestaurant = await Restaurant.findById(req.params.restaurantID)
        if (!foundRestaurant) {
            return res.status(404).json({ message: "restaurant does not exist" })
        }
        if (foundRestaurant.isApproved === false) {
            return res.status(409).json({ message: "restaurant is already disapprove" })
        }
        const approvedRestaurant = await Restaurant.findByIdAndUpdate(req.params.restaurantID, { isApproved: false },
            { returnDocument: "after" })
        res.status(200).json(approvedRestaurant)
    }
    catch (err) { console.log(err) }
}

async function deleteUser(req, res) {
    try {
        const foundUser = await User.findById(req.params.userID)
        if (!foundUser) {
            return res.status(404).json({ message: "user does not exist" })
        }
        if (foundUser.isDeleted === true) {
            return res.status(409).json({ message: "user already deleted" })
        }
        await User.findByIdAndUpdate(req.params.userID, { isDeleted: true },
            { returnDocument: "after" })
        res.status(200).json({ message: "user deleted" })

    } catch (err) {
        console.log(err)
    }
}


async function approveUser(req, res) {
    try {
        const foundUser = await User.findById(req.params.userID)
        if (!foundUser) {
            return res.status(404).json({ message: "user does not exist" })
        }
        if (foundUser.isDeleted === false) {
            return res.status(409).json({ message: "user already approved" })
        }
        await User.findByIdAndUpdate(req.params.userID, { isDeleted: false },
            { returnDocument: "after" })
        res.status(200).json({ message: "user approved" })
    } catch (err) {
        console.log(err)
    }
}


module.exports = {
    deleteUser,
    approveRestaurant,
    dissApproveRestaurant,
    approveUser,
    getAllRestaurants,
    getAllUsers
}