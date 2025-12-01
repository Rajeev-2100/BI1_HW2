import useFetch from "../usefetch";

const HotelOneDetail = ({ hotelName }) => {
  const { data, loading, error } = useFetch(
    `http://localhost:3001/hotels/name/${hotelName}`
  );

  return (
    <>
      {data?.data.map((hotel) => (
          <div key={hotel._id}>
            <h2>{hotel.name}</h2>
            <p>
              <b>Location: </b>
              {hotel.location}
            </p>
            <p>
              <b>Rating: </b>
              {hotel.rating}
            </p>
            <p>
              <b>Price Range: </b>
              {hotel.priceRange}
            </p>
          </div>
      ))}
    </>
  );
};

export default HotelOneDetail;
