import AddFormDetailOfHotel from "./components/AddFormDetailOfHotel"
import AllHotelDetails from "./components/AllHotelDetails"
import HotelOneDetail from "./components/HotelOneDetail"

function App() {
  return (
    <>
      <AddFormDetailOfHotel/>
      <AllHotelDetails/>
      <HotelOneDetail hotelName="Taj Hotel"/>
    </>
  )
}

export default App
