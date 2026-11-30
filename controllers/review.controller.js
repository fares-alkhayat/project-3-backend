const Review = require('../models/Review')


async function getOneReview(req, res) {
    try {
        const foundReview = await Review.findById()
        res.status(200).json(foundReview)
    }
    catch (err) {
        res.status(404).json({ message: "The review you are trying to locate cannot be found." })
    }
}

async function createReview(req, res) {
    try {
        const createdReview = await Review.create({
            text: req.body.text,
            rating: req.body.rating,
            restaurant: req.params.restaurantID,
            user: req.user._id
        }
        )
        console.log(req.user._id)
        res.status(200).json(createdReview)
    } catch (err) {
        console.log(err)
        res.status(400).json({ message: "Review cannot be created." })
    }
}

module.exports = {
    getOneReview,
    createReview
}
