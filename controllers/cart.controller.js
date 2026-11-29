const Cart = require('../models/Cart')

async function createCart(req, res) {
    try {
        const newCart = await Cart.create({
            user: req.user._id,
            menuItem: req.body.menuItem._id,
            total: req.body.menuItem.price
        })
        res.status(201).json(newCart)
    } catch (err) {
        console.log(err)
    }
}

async function editCart(req, res) {
    try {
        const foundCart = await Cart.findOne({ user: req.user._id })
        const updatedCart = await Cart.updateOne({ user: req.user._id }, {
            menuItem: req.body.menuItem._id,
            total: foundCart.total + req.body.menuItem.price

        },
            { returnDocument: "after", runValidators: true })
        res.status(201).json(updatedCart)
    } catch (err) {
        console.log(err)
    }
}

async function getCart(req, res) {
    try {
        const oneCart = await Cart.findOne({ user: req.user._id })
        res.status(200).json(oneCart)
    } catch (err) {
        console.log(err)
    }
}
module.exports = {
    createCart,
    editCart,
}