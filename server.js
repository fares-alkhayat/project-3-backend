// imports
const express = require("express") //importing express package
const app = express() // creates a express application
const dotenv = require("dotenv").config() //this allows me to use my .env values in this file
const morgan = require('morgan')
const cors = require('cors')
const connectToDB = require('./config/db.js')
const createAdmin = require('./admin.js')

// Routes Import
const authRoutes = require('./routes/auth.routes')
const restaurantRoutes = require('./routes/restaurant.routes.js')
const menuRoutes = require('./routes/menuItems.routes.js')
const cartRoutes = require('./routes/cart.routes.js')
const categoryRoutes = require('./routes/category.routes.js')
const adminRoutes = require('./routes/admin.routes.js')


// Middleware
app.use(
    cors({
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
    })
);
app.use(express.json())
app.use(morgan('dev'))

createAdmin()
// Routes
app.use('/auth', authRoutes)
app.use('/restaurants', restaurantRoutes)
app.use('/menus', menuRoutes)
app.use('/carts', cartRoutes)
app.use('/category', categoryRoutes)
app.use('/admin', adminRoutes)



// connect to database and listen on Port 3000
async function startServer() {
    const PORT = process.env.PORT || 3000;
    await connectToDB();

    app.listen(PORT, () => {
        console.log(`App is running on port ${PORT}`);
    });
}
startServer();