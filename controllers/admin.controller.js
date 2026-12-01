const User = require('../models/User')
const Restaurant = require('../models/Restaurant')
const Category = require('../models/Category')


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

/* async function createCategory(req, res) {
    try {
        const { category } = req.body
        if (!category) {
            return res.status(400).json({ message: "invalid input" })
        }
        const newCategory = await Category.create({
            category,
        })
        res.status(201).json(newCategory)
    }
    catch (err) {
        console.log(err)
    }
}

async function editCategory(req, res) {
    try {
        const { category } = req.body
        const foundCategory = await Category.findById(req.params.categoryID)
        if (!foundCategory) {
            return res.status(404).json({ message: "invalid category" })
        }
        if (!category) {
            return res.status(400).json({ message: "invalid input" })
        }
        const editedCategory = await Category.findByIdAndUpdate(req.params.categoryID, {
            category,
        }, { returnDocument: "after" })
        res.status(200).json(editedCategory)
    }
    catch (err) {
        console.log(err)
    }
}

async function deleteCategory(req, res) {
    try {
        const foundCategory = await Category.findById(req.params.categoryID)
        if (!foundCategory) {
            return res.status(404).json({ message: "invalid category" })
        }
        await Category.findByIdAndDelete(req.params.categoryID)
        res.sendStatus(204)
    }
    catch (err) {
        console.log(err)
    }
} */

module.exports = {
    deleteUser,
    approveRestaurant,
    dissApproveRestaurant,
    approveUser,
    /*     createCategory,
        editCategory,
        deleteCategory */
}