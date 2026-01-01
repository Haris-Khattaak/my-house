import React from 'react';
import { FaStar, FaMapMarkerAlt } from 'react-icons/fa';

const PropertyCard = ({ property }) => {
  return (
    <div className="property-card">
      <div style={{ position: 'relative' }}>
        <img 
          src={property.image} 
          alt={property.name} 
          className="property-image"
        />
        <div className="property-badge">
          {property.type}
        </div>
      </div>
      
      <div className="property-content">
        <div className="property-rating">
          <FaStar />
          <span style={{ marginLeft: '8px', fontWeight: '600' }}>
            {property.rating}
          </span>
        </div>
        
        <h3 style={{ fontSize: '20px', marginBottom: '10px' }}>
          {property.name}
        </h3>
        
        <div className="property-location">
          <FaMapMarkerAlt />
          <span>{property.location}</span>
        </div>
        
        <div className="property-price">
          ${property.price} <span style={{ fontSize: '16px', color: '#666' }}>/month</span>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;