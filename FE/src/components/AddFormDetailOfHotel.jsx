import { useState } from "react";

const AddHotelForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    category: [],
    location: [],
    rating: 0,
    reviews: [],
    website: "",
    phoneNumber: "",
    checkInTime: "",
    checkOutTime: "",
    amenities: [],
    priceRange: "",
    reservationsNeeded: false,
    isParkingAvailable: false,
    isWifiAvailable: false,
    isPoolAvailable: false,
    isSpaAvailable: false,
    isRestaurantAvailable: false,
    photos: []
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (["category", "location", "amenities", "photos"].includes(name)) {
      setFormData({
        ...formData,
        [name]: value.split(",").map(item => item.trim())
      });
    } else {
      setFormData({
        ...formData,
        [name]: type === "checkbox" ? checked : value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
        const response = await fetch('http://localhost:3001/hotels', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData)
        })

        if(!response.ok){                
          throw ' Failed to Book Details'
        }

        const data = await response.json()
        if(data){
            console.log("New Hotel data: ",data)
        }

    } catch (error) {
      console.log(error.message)  
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Hotel</h2>

      <input type="text" name="name" placeholder="Hotel Name" value={formData.name} onChange={handleChange} />
      <br /><br />

      <select name="category" onChange={handleChange}>
        <option value="">Select Category</option>
        <option>Budget</option>
        <option>Mid-Range</option>
        <option>Luxury</option>
        <option>Boutique</option>
        <option>Resort</option>
        <option>Other</option>
      </select><br /><br />

      <input name="location" value={formData.location} placeholder="Location" onChange={handleChange} /><br /><br />

      <input type="number" value={formData.rating} placeholder="Rating" name="rating" onChange={handleChange} /><br /><br />

      <input name="website" value={formData.website} placeholder="Website" onChange={handleChange} /><br /><br />

      <input name="phoneNumber" value={formData.phoneNumber} placeholder="Phone Number" onChange={handleChange} /><br /><br />

      <input name="checkInTime" value={formData.checkInTime} placeholder="Check In Time" onChange={handleChange} /><br /><br />

      <input name="checkOutTime" value={formData.checkOutTime} placeholder="Check Out Time" onChange={handleChange} /><br /><br />

      <input name="amenities" value={formData.amenities} placeholder="Amenities" onChange={handleChange} /><br /><br />

      <select name="priceRange" onChange={handleChange}>
        <option value="">Select Price Range</option>
        <option>$$ (11-30)</option>
        <option>$$$ (31-60)</option>
        <option>$$$$ (61+)</option>
        <option>Other</option>
      </select><br /><br />

      <label><input type="checkbox" value={formData.isParkingAvailable} name="isParkingAvailable" onChange={handleChange} /> Parking</label><br /><br />
      <label><input type="checkbox" value={formData.isWifiAvailable} name="isWifiAvailable" onChange={handleChange} /> Wifi</label><br /><br />
      <label><input type="checkbox" value={formData.isPoolAvailable} name="isPoolAvailable" onChange={handleChange} /> Pool</label><br /><br />
      <label><input type="checkbox" value={formData.isSpaAvailable} name="isSpaAvailable" onChange={handleChange} /> Spa</label><br /><br />
      <label><input type="checkbox" value={formData.reservationsNeeded} name="isRestaurantAvailable" onChange={handleChange} /> Restaurant</label><br /><br />

      <input name="photos" value={formData.photos} placeholder="Photo" onChange={handleChange} /><br /><br />

      <button type="submit">Add Hotel</button>
    </form>
  );
};

export default AddHotelForm;