const dotenv = require("dotenv").config()
const bcrypt = require("bcrypt");
const User = require('./models/User')
const connectToDB = require('./config/db')
const mongoose = require("mongoose");


async function createadmin() {
    await connectToDB()
    console.log('Admin Seeded')
    const adminInDatabase = await User.findOne({ username: process.env.ADMIN_USERNAME })

    if (adminInDatabase) {
        return
    } else {
        const hashedPassword = bcrypt.hashSync(process.env.ADMIN_PASSWORD, 14)
        await User.create({
            username: process.env.ADMIN_USERNAME,
            hashedPassword: hashedPassword,
            role: 'admin'
        })
    }
    await mongoose.disconnect()
}


module.exports = createadmin