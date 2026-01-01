import React from 'react';
import { FaStar, FaMapMarkerAlt, FaBed, FaBath, FaSquare } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';

const DetailsPage = ({ property, onBack }) => {
  if (!property) return null;

  return (
    <div>
      <Header />
      
      <div className="container">
        <button 
  onClick={onBack}
  className="back-button"
>
  ← Back to Properties
</button>
        
        <div className="property-details">
          <div className="details-image-container">
            <img 
              src={property.image} 
              alt={property.name}
              className="details-main-image"
            />
            <div className="image-badge">{property.type}</div>
          </div>
          
          <div className="details-content">
            <div className="details-header">
              <h1>{property.name}</h1>
              <div className="details-rating">
                <FaStar /> <span>{property.rating}</span>
              </div>
            </div>
            
            <div className="details-location">
              <FaMapMarkerAlt /> <span>{property.location}</span>
            </div>
            
            <div className="details-price">
              ${property.price} <span>/month</span>
            </div>
            
            <div className="details-features">
              <div className="feature">
                <FaBed /> <span>3 Bedrooms</span>
              </div>
              <div className="feature">
                <FaBath /> <span>2 Bathrooms</span>
              </div>
              <div className="feature">
                <FaSquare /> <span>1500 sq ft</span>
              </div>
            </div>
            
            <div className="details-description">
              <h3>Description</h3>
              <p>
                This beautiful {property.type.toLowerCase()} offers stunning views and modern amenities. 
                Located in the heart of {property.location}, it features spacious rooms, 
                updated kitchen appliances, and access to community facilities.
              </p>
              <p>
                Perfect for {property.type === 'Villa' ? 'family living' : 'urban professionals'}, 
                this property combines comfort with style.
              </p>
            </div>
            
            <div className="details-amenities">
              <h3>Amenities</h3>
              <ul>
                <li>✔️ Swimming Pool</li>
                <li>✔️ Gym Facility</li>
                <li>✔️ Parking Space</li>
                <li>✔️ Security System</li>
                <li>✔️ High-speed Internet</li>
                <li>✔️ Air Conditioning</li>
              </ul>
            </div>
            
            <button className="contact-button">
              Contact Agent
            </button>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default DetailsPage;