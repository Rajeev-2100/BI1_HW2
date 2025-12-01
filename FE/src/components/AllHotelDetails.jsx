import useFetch from "../usefetch"

const AllHotelDetails = () => {

    const { data, loading, error } = useFetch('http://localhost:3001/hotels')
    console.log(data);


    return (
        <>
        <h2>All Hotels</h2>
            <ul>
                {data?.data.map(hotel => (

                    <li key={hotel._id}>{hotel.name}</li>
            ))}
            </ul>
        </>
    )
}

export default AllHotelDetails
