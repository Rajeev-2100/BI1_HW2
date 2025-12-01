const cors = require('cors')
const { initializeDatabase } = require('./db/db.connect')
const Hotel = require('./models/hotels.model')

const express = require('express')

const app = express()

const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));



initializeDatabase()

app.use(express.json())

async function getAllDetailByHotelName(){
  try {
    const hotel = await Hotel.find()
    return hotel
  } catch (error) {
    throw error
  }
}

app.get('/hotels', async (req,res) => {
  try {
    const hotel = await getAllDetailByHotelName()
    res.status(201).json({message: 'Hotel Data: ', data: hotel})
  } catch (error) {
    res.status(500).json({error: 'Failed to fetch to hotel details'})
  }
})

async function getDetailByHotelTitle(hotelTitle) {
  try {
    const hotel = await Hotel.findOne({title: hotelTitle})
    return hotel
  } catch (error) {
    throw error
  }
}

app.get('/hotels/title/:hotelTitle', async (req,res) => {
  try {
    const hotel = await getDetailByHotelTitle(req.params.hotelTitle)
    if(hotel.length > 0){
      res.status(201).json({message: 'Hotel Details: ', data: hotel})
    }
    res.status(404).json({error: 'Hotel title not found'})

  } catch (error) {
    res.status(500).json({Error: 'Failed to fetch hotel details'})
  }
})


const PORT = 3001

app.listen(PORT, () => {
  console.log('Server is running on this PORT', PORT)
})