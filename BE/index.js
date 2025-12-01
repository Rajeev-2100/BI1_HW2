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

async function getDetailByHotelTitle(hotelName) {
  try {
    const hotel = await Hotel.find({name: hotelName})
    return hotel
  } catch (error) {
    throw error
  }
}

app.get('/hotels/name/:hotelName', async (req, res) => {
  try {
    const hotel = await getDetailByHotelTitle(req.params.hotelName);

    if (!hotel || hotel.length === 0) {
      return res.status(404).json({ error: 'Hotel name not found' });
    }

    res.status(200).json({ message: 'Hotel Details', data: hotel });

  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch hotel details' });
  }
});


async function createNewHotel (newHotel){
  try {
    const hotel = new Hotel(newHotel)
    return await hotel.save()
  } catch (error) {
    throw error
  }
}

app.post('/hotels', async (req, res) => {
  try {
    const hotel = await createNewHotel(req.body);

    if (!hotel) {
      return res.status(404).json({ error: 'Check the data again' });
    }

    res.status(201).json(hotel);

  } catch (error) {
    res.status(500).json({ error: 'Failed to add New Hotel' });
  }
});

async function HotelDeleteById(hotelId){
  try {
    const hotel = await Hotel.findByIdAndDelete(hotelId)
    return hotel
  } catch (error) {
    throw error
  }
}

app.delete("/hotels/:hotelId", async (req, res) => {
  try {
    const hotel = await HotelDeleteById(req.params.hotelId);
    if (hotel) {
      res.status(201).json({ message: "Hotel Data deleted successfully: ", data: hotel });
    } else {
      res.status(404).json({ error: "Hotel API not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to Fetch Hotel details" });
  }
});



const PORT = 3001

app.listen(PORT, () => {
  console.log('Server is running on this PORT', PORT)
})