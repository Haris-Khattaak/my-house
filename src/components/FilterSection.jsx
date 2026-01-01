import React from 'react';

const FilterSection = ({ searchTerm, setSearchTerm, typeFilter, setTypeFilter, handleSearch }) => {
  return (
    <div className="filter-section">
      <input
        type="text"
        placeholder="Search properties or locations..."
        className="filter-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
      <select 
        className="filter-input"
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
      >
        <option value="all">All Types</option>
        <option value="Villa">Villa</option>
        <option value="Apartment">Apartment</option>
        <option value="Loft">Loft</option>
        <option value="Studio">Studio</option>
      </select>
      
      <button className="filter-button" onClick={handleSearch}>
        Search Properties
      </button>
    </div>
  );
};

export default FilterSection;