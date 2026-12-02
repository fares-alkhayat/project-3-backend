const Cart = require("../models/Cart");
const MenuItem = require("../models/MenuItems");

async function createCart(req, res) {
    try {
        const oneMenuItem = await MenuItem.findById(req.body.menuItem);
        const newCart = await Cart.create({
            user: req.user._id,
            menuItem: oneMenuItem._id,
            total: oneMenuItem.price,
        });
        res.status(201).json(newCart);
    } catch (err) {
        console.log(err);
    }
}

async function editCart(req, res) {
    try {
        const oneMenuItem = await MenuItem.findById(req.body.menuItem);
        const foundCart = await Cart.findOne({ user: req.user._id }).populate("user");
        if (!foundCart) {
            return res.status(401).json({ message: "you cant edit this cart" })
        }
        if (foundCart.user._id != req.user._id) {
            return res.status(409).json({ message: "you cant edit this cart" })
        }
        const updatedCart = await Cart.updateOne(
            { user: req.user._id },
            {
                $push: { menuItem: oneMenuItem._id },
                total: foundCart.total + oneMenuItem.price,
            },
            { returnDocument: "after", runValidators: true },
        );
        res.status(201).json(updatedCart);
    } catch (err) {
        console.log(err);
    }
}

async function getCart(req, res) {
    try {
        const oneCart = await Cart.findOne({ user: req.user._id })
            .populate("user", "username")
            .populate("menuItem");
        res.status(200).json(oneCart);
    } catch (err) {
        console.log(err);
    }
}
async function deleteOneItemCart(req, res) {
    try {
        const oneMenuItem = await MenuItem.findById(req.body.menuItem);
        const foundCart = await Cart.findOne({ user: req.user._id }).populate("user");
        if (!foundCart.total === 0 || foundCart.total < 0) {
            return res.status(409).json({ message: "cart is empty" });
        }
        if (!foundCart) {
            return res.status(401).json({ message: "you cant edit this cart" })
        }
        if (foundCart.user._id != req.user._id) {
            return res.status(409).json({ message: "you cant edit this cart" })
        }
        const deletedOneItemCart = await Cart.updateOne(
            { user: req.user._id },
            {
                $pull: { menuItem: oneMenuItem._id },
                total: foundCart.total - oneMenuItem.price,
            },
            { returnDocument: "after", runValidators: true },
        );
        res.status(200).json(deletedOneItemCart);
    } catch (error) {
        console.log(error);
    }
}
async function deleteCart(req, res) {
    try {
        const foundCart = await Cart.findOne({ user: req.user._id }).populate("user");
        if (!foundCart) {
            return res.status(401).json({ message: "you cant edit this cart" })
        }
        if (foundCart.user._id != req.user._id) {
            return res.status(409).json({ message: "you cant edit this cart" })
        }

        await Cart.findByIdAndDelete(req.params.cartId);
        res.sendStatus(204)
    } catch (error) {
        console.log(error);
    }
}
module.exports = {
    createCart,
    editCart,
    getCart,
    deleteOneItemCart,
    deleteCart,
};