import React, { useState } from 'react';
import Header from '../components/Header';
import FilterSection from '../components/FilterSection';
import PropertyCard from '../components/PropertyCard';
import Footer from '../components/Footer';
import { properties } from '../data/properties';

const HomePage = ({ onPropertyClick }) => {
  const [filteredProperties, setFilteredProperties] = useState(properties);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');

  const handleSearch = () => {
    const filtered = properties.filter(property => {
      const matchesSearch = property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          property.location.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'all' || property.type === typeFilter;
      return matchesSearch && matchesType;
    });
    setFilteredProperties(filtered);
  };

  return (
    <div>
      <Header />
      
      <div className="container">
        <FilterSection 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          handleSearch={handleSearch}
        />
        
        <div className="properties-container">
          <h2>Discover Properties</h2>
          <p>Find the perfect place to stay</p>
          
          {filteredProperties.length === 0 ? (
            <div className="no-properties">
              <h3>No properties found</h3>
              <p>Try adjusting your search or filters.</p>
            </div>
          ) : (
            <div className="properties-grid">
              {filteredProperties.map(property => (
                <div key={property.id} onClick={() => onPropertyClick(property)}>
                  <PropertyCard property={property} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default HomePage;