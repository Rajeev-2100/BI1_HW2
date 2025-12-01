const mongoose = require('mongoose')
require('dotenv').config()

const mongoUri = process.env.mongo_URL

const initializeDatabase = async () => {
    await mongoose
    .connect(mongoUri)
    .then(() => console.log('Connect to Database'))
    .catch((error) => console.log('Error connecting to Database', error))
}


module.exports = { initializeDatabase }

