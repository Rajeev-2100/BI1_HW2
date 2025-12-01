import { useState } from "react";
import useFetch from "../usefetch"

const AllHotelDetails = () => {
    const [SuccessMessage, setSuccessMessage] = useState('')

    const { data, loading, error } = useFetch('http://localhost:3001/hotels')
    console.log(data);

    const handleDelete = async (hotelId) => {
        try {
            const response = await fetch(`http://localhost:3001/hotels/${hotelId}`, {
                method: 'DELETE',
            })

            if(!response.ok){
                throw error
            }

            const data = await response.json()
            if(data){
                console.log('Data Deleted Successfully: ', data)
                setSuccessMessage('Hotel Data Deleted Successfully')
            }
        } catch (error) {
            throw error
        }
    }

    if(loading) <p>Loading...</p>
    if(error) <p>Error</p>
    return (
        <>
        <h2>All Hotels</h2>
            <ul>
                {data?.data.map(hotel => (

                    <li key={hotel._id}>{hotel.name} <button onClick={() => handleDelete(hotel._id)}>Delete</button></li>
            ))}
            <p>{SuccessMessage}</p>
            </ul>
        </>
    )
}

export default AllHotelDetails
